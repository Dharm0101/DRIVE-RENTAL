const dns = require('dns');
const mongoose = require('mongoose');

/**
 * Connect to MongoDB with retry logic and SRV DNS fallback
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('MONGO_URI is not defined in environment variables. Exiting...');
    process.exit(1);
  }

  // Fallback to public DNS if Node defaults to loopback on Windows for mongodb+srv:// URIs
  const applyDnsFallback = () => {
    try {
      dns.setServers(['8.8.8.8', '8.8.4.4']);
      console.log('Applied DNS fallback (8.8.8.8, 8.8.4.4) for MongoDB SRV lookup');
    } catch (dnsError) {
      console.error(`Failed to apply DNS fallback: ${dnsError.message}`);
    }
  };

  if (mongoUri.startsWith('mongodb+srv://')) {
    const servers = dns.getServers();
    if (servers.length > 0 && servers.every((s) => s === '127.0.0.1' || s === '::1')) {
      applyDnsFallback();
    }
  }

  const MAX_RETRIES = 5;
  let retries = 0;

  while (retries < MAX_RETRIES) {
    try {
      const conn = await mongoose.connect(mongoUri);
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      break;
    } catch (error) {
      retries += 1;
      console.error(`MongoDB connection attempt ${retries} failed: ${error.message}`);

      if (
        mongoUri.startsWith('mongodb+srv://') &&
        error.message.includes('querySrv ECONNREFUSED')
      ) {
        applyDnsFallback();
      }

      if (retries >= MAX_RETRIES) {
        console.error('Max retries reached. Exiting...');
        process.exit(1);
      }
      // Wait 5 seconds before retrying
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }

  // Connection event listeners
  mongoose.connection.on('connected', () => {
    console.log('Mongoose connected to DB');
  });

  mongoose.connection.on('error', (err) => {
    console.error(`Mongoose connection error: ${err.message}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected from DB');
  });

  // Graceful shutdown
  process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('Mongoose connection closed due to app termination');
    process.exit(0);
  });
};

module.exports = connectDB;
