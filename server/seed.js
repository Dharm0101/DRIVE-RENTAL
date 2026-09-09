require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Vehicle = require('./models/Vehicle');
const Booking = require('./models/Booking');
const Review = require('./models/Review');
const Notification = require('./models/Notification');
const bcrypt = require('bcryptjs');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/drivehub');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await User.deleteMany();
    await Vehicle.deleteMany();
    await Booking.deleteMany();
    await Review.deleteMany();
    await Notification.deleteMany();

    console.log('Creating users...');
    
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@drivehub.com',
      password: 'password123',
      role: 'admin',
      phone: '9876543210'
    });

    const customer = await User.create({
      name: 'Customer User',
      email: 'customer@drivehub.com',
      password: 'password123',
      role: 'customer',
      phone: '9876543212'
    });

    console.log('Creating 60 vehicles...');
    
    const brands = ['Toyota', 'Honda', 'Hyundai', 'Ford', 'Tata', 'Mahindra', 'Kia', 'Maruti Suzuki', 'Royal Enfield', 'Bajaj'];
    const models = {
      'car': ['Camry', 'City', 'Verna', 'Mustang', 'Altroz', 'Swift', 'Baleno'],
      'suv': ['Fortuner', 'CR-V', 'Creta', 'Endeavour', 'Harrier', 'Scorpio', 'Seltos'],
      'bike': ['Classic 350', 'Pulsar', 'Duke 390', 'Ninja', 'Himalayan'],
      'truck': ['Ace Gold', 'Bolero Pik-Up', 'Super Ace'],
      'van': ['Eeco', 'Omni', 'Winger']
    };
    const imagesMap = {
      'car': '/vehicles/car1.jpg',
      'suv': '/vehicles/suv1.jpg',
      'bike': '/vehicles/bike1.jpg',
      'truck': '/vehicles/truck1.jpg',
      'van': '/vehicles/car2.jpg'
    };
    
    const cities = ['Mumbai', 'Delhi', 'Bengaluru', 'Pune', 'Hyderabad', 'Chennai'];
    const fuelTypes = ['petrol', 'diesel', 'electric', 'hybrid', 'cng'];

    const vehiclesData = [];
    
    for (let i = 0; i < 60; i++) {
      const categories = ['car', 'suv', 'bike', 'truck', 'van'];
      const category = categories[Math.floor(Math.random() * categories.length)];
      const brand = brands[Math.floor(Math.random() * brands.length)];
      const modelList = models[category];
      const model = modelList[Math.floor(Math.random() * modelList.length)];
      const year = Math.floor(Math.random() * (2024 - 2015 + 1)) + 2015;
      
      const isBike = category === 'bike';
      const seats = isBike ? 2 : (category === 'suv' || category === 'van' ? 7 : (category === 'truck' ? 2 : 5));
      const basePrice = isBike ? 800 : (category === 'suv' ? 3000 : 1500);
      const pricePerDay = basePrice + Math.floor(Math.random() * 1000);

      vehiclesData.push({
        title: `${brand} ${model} ${year}`,
        description: `A well-maintained ${category} perfect for your next trip. Regularly serviced and in excellent condition.`,
        category: category,
        brand: brand,
        model: model,
        year: year,
        fuelType: fuelTypes[Math.floor(Math.random() * fuelTypes.length)],
        transmission: Math.random() > 0.5 ? 'automatic' : 'manual',
        seats: seats,
        pricePerDay: pricePerDay,
        images: [
          { url: imagesMap[category], publicId: `mock_${i}` }
        ],
        location: { 
          address: `${Math.floor(Math.random() * 100)} Main St`, 
          city: cities[Math.floor(Math.random() * cities.length)], 
          state: 'State', 
          pincode: '400000' 
        },
        features: isBike ? ['ABS', 'Disc Brakes'] : ['AC', 'Bluetooth', 'Airbags', 'Power Steering'],
        isAvailable: true,
        averageRating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
        totalReviews: Math.floor(Math.random() * 50)
      });
    }

    await Vehicle.insertMany(vehiclesData);
    
    console.log('Data Successfully Seeded with 60 vehicles!');
    console.log('---');
    console.log('Test Accounts (Password: password123)');
    console.log('- admin@drivehub.com');
    console.log('- customer@drivehub.com');
    
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
