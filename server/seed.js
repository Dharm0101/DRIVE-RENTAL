require('dotenv').config();
const dns = require('dns');
const mongoose = require('mongoose');
const User = require('./models/User');
const Vehicle = require('./models/Vehicle');
const Booking = require('./models/Booking');
const Review = require('./models/Review');
const Notification = require('./models/Notification');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/drivehub';
  if (mongoUri.startsWith('mongodb+srv://')) {
    const servers = dns.getServers();
    if (servers.length > 0 && servers.every((s) => s === '127.0.0.1' || s === '::1')) {
      try {
        dns.setServers(['8.8.8.8', '8.8.4.4']);
      } catch (e) {}
    }
  }
  const conn = await mongoose.connect(mongoUri);
  console.log(`MongoDB Connected: ${conn.connection.host}`);
};

const getRealVehicles = (ownerId) => [
  {
    owner: ownerId,
    title: 'BMW M340i',
    description: 'Performance-tuned luxury sport sedan featuring xDrive all-wheel drive, turbocharged inline-6 power, and a refined driver-focused cockpit.',
    category: 'luxury',
    brand: 'BMW',
    model: 'M340i',
    year: 2024,
    fuelType: 'petrol',
    transmission: 'automatic',
    seats: 5,
    pricePerDay: 9500,
    images: [
      { url: '/vehicles/bmw_340i.png', publicId: 'bmw_340i' },
      { url: '/vehicles/m340i.jpg', publicId: 'm340i' },
    ],
    location: { address: 'SG Highway', city: 'Ahmedabad', state: 'Gujarat', pincode: '380054' },
    features: ['Sunroof', 'Navigation', 'Apple CarPlay', 'Leather Seats', 'Cruise Control', '360 Camera'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.9,
    totalReviews: 24,
  },
  {
    owner: ownerId,
    title: 'Mercedes-Benz CLA 200',
    description: 'Sleek four-door luxury coupe with frameless doors, ambient cabin lighting, and smooth turbocharged efficiency for city and highway drives.',
    category: 'luxury',
    brand: 'Mercedes-Benz',
    model: 'CLA 200',
    year: 2023,
    fuelType: 'petrol',
    transmission: 'automatic',
    seats: 5,
    pricePerDay: 8500,
    images: [
      { url: '/vehicles/mercedes_cla_200.png', publicId: 'mercedes_cla_200' },
      { url: '/vehicles/cla200.jpg', publicId: 'cla200' },
    ],
    location: { address: 'Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050' },
    features: ['Panoramic Sunroof', 'Ambient Lighting', 'Leather Seats', 'Apple CarPlay', 'Reverse Camera'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.8,
    totalReviews: 19,
  },
  {
    owner: ownerId,
    title: 'Mercedes-AMG GT R',
    description: 'Track-inspired luxury grand tourer with twin-turbo V8 performance, aggressive aerodynamics, and unmistakable road presence.',
    category: 'luxury',
    brand: 'Mercedes-AMG',
    model: 'GT R',
    year: 2023,
    fuelType: 'petrol',
    transmission: 'automatic',
    seats: 2,
    pricePerDay: 18000,
    images: [
      { url: '/vehicles/mercedes_cla.jpg', publicId: 'mercedes_amg_gtr' },
    ],
    location: { address: 'Worli Sea Face', city: 'Mumbai', state: 'Maharashtra', pincode: '400018' },
    features: ['Sport Exhaust', 'Paddle Shifters', 'Navigation', 'Leather Seats', 'Parking Sensors'],
    isAvailable: true,
    status: 'approved',
    averageRating: 5.0,
    totalReviews: 11,
  },
  {
    owner: ownerId,
    title: 'Range Rover Sport',
    description: 'Commanding luxury SUV offering effortless off-road capability, plush air suspension, and first-class comfort on every journey.',
    category: 'suv',
    brand: 'Land Rover',
    model: 'Range Rover Sport',
    year: 2024,
    fuelType: 'diesel',
    transmission: 'automatic',
    seats: 5,
    pricePerDay: 14000,
    images: [
      { url: '/vehicles/rangerover-sport.jpg', publicId: 'rangerover_sport' },
    ],
    location: { address: 'Connaught Place', city: 'Delhi', state: 'Delhi', pincode: '110001' },
    features: ['4x4', 'Panoramic Sunroof', 'Meridian Audio', 'Heated Seats', '360 Camera', 'Air Suspension'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.9,
    totalReviews: 16,
  },
  {
    owner: ownerId,
    title: 'Toyota Fortuner',
    description: 'Rugged, reliable full-size 7-seater SUV built for highway cruises, family road trips, and tough terrains with strong diesel torque.',
    category: 'suv',
    brand: 'Toyota',
    model: 'Fortuner',
    year: 2023,
    fuelType: 'diesel',
    transmission: 'automatic',
    seats: 7,
    pricePerDay: 4500,
    images: [
      { url: '/vehicles/fortuner.jpg', publicId: 'fortuner' },
    ],
    location: { address: 'Kalyani Nagar', city: 'Pune', state: 'Maharashtra', pincode: '411014' },
    features: ['7-Seater', '4x4', 'Rear AC', 'Cruise Control', 'Bluetooth', 'Airbags'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.8,
    totalReviews: 34,
  },
  {
    owner: ownerId,
    title: 'Mahindra XUV700',
    description: 'Feature-packed modern SUV with twin panoramic displays, ADAS safety suite, skyroof, and spacious seating for long family trips.',
    category: 'suv',
    brand: 'Mahindra',
    model: 'XUV700',
    year: 2024,
    fuelType: 'diesel',
    transmission: 'automatic',
    seats: 7,
    pricePerDay: 3500,
    images: [
      { url: '/vehicles/xuv700.jpg', publicId: 'xuv700' },
    ],
    location: { address: 'Indiranagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560038' },
    features: ['Panoramic Sunroof', 'ADAS', '7-Seater', 'Apple CarPlay', 'Dual Zone AC', 'Airbags'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.7,
    totalReviews: 29,
  },
  {
    owner: ownerId,
    title: 'Honda Amaze',
    description: 'Practical, fuel-efficient compact sedan ideal for smooth city commutes, airport runs, and comfortable weekend getaways.',
    category: 'sedan',
    brand: 'Honda',
    model: 'Amaze',
    year: 2023,
    fuelType: 'petrol',
    transmission: 'automatic',
    seats: 5,
    pricePerDay: 1800,
    images: [
      { url: '/vehicles/amaze.jpg', publicId: 'amaze' },
    ],
    location: { address: 'Navrangpura', city: 'Ahmedabad', state: 'Gujarat', pincode: '380009' },
    features: ['AC', 'Bluetooth', 'Reverse Camera', 'Power Steering', 'Airbags'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.5,
    totalReviews: 22,
  },
  {
    owner: ownerId,
    title: 'Maruti Suzuki Ciaz',
    description: 'Spacious executive sedan offering generous rear legroom, refined ride quality, and excellent highway fuel economy.',
    category: 'sedan',
    brand: 'Maruti Suzuki',
    model: 'Ciaz',
    year: 2022,
    fuelType: 'petrol',
    transmission: 'manual',
    seats: 5,
    pricePerDay: 2000,
    images: [
      { url: '/vehicles/ciaz.jpg', publicId: 'ciaz' },
    ],
    location: { address: 'Banjara Hills', city: 'Hyderabad', state: 'Telangana', pincode: '500034' },
    features: ['AC', 'Rear AC', 'Cruise Control', 'Bluetooth', 'Keyless Entry', 'Airbags'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.6,
    totalReviews: 18,
  },
  {
    owner: ownerId,
    title: 'Maruti Suzuki Swift',
    description: 'Zippy, easy-to-park hatchback perfect for daily city driving with low fuel consumption and nimble handling.',
    category: 'hatchback',
    brand: 'Maruti Suzuki',
    model: 'Swift',
    year: 2023,
    fuelType: 'petrol',
    transmission: 'manual',
    seats: 5,
    pricePerDay: 1400,
    images: [
      { url: '/vehicles/swift.jpg', publicId: 'swift' },
    ],
    location: { address: 'Adyar', city: 'Chennai', state: 'Tamil Nadu', pincode: '600020' },
    features: ['AC', 'Bluetooth', 'Power Windows', 'Power Steering', 'Airbags'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.6,
    totalReviews: 41,
  },
  {
    owner: ownerId,
    title: 'Royal Enfield Continental GT 650',
    description: 'Classic cafe racer powered by a smooth 648cc parallel-twin engine, built for spirited weekend rides and coastal highways.',
    category: 'bike',
    brand: 'Royal Enfield',
    model: 'Continental GT 650',
    year: 2023,
    fuelType: 'petrol',
    transmission: 'manual',
    seats: 2,
    pricePerDay: 1600,
    images: [
      { url: '/vehicles/gt650.jpg', publicId: 'gt650' },
    ],
    location: { address: 'Candolim', city: 'Goa', state: 'Goa', pincode: '403515' },
    features: ['Dual Channel ABS', 'Disc Brakes', 'Electric Start', 'Parallel Twin Engine'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.9,
    totalReviews: 27,
  },
  {
    owner: ownerId,
    title: 'Tesla Model S',
    description: 'All-electric luxury sedan with instant acceleration, minimalist tech-forward interior, and long-range highway capability.',
    category: 'luxury',
    brand: 'Tesla',
    model: 'Model S',
    year: 2023,
    fuelType: 'electric',
    transmission: 'automatic',
    seats: 5,
    pricePerDay: 11000,
    images: [
      { url: '/vehicles/tesla.jpg', publicId: 'tesla_model_s' },
    ],
    location: { address: 'Cyber Hub', city: 'Gurugram', state: 'Haryana', pincode: '122002' },
    features: ['Autopilot', 'Glass Roof', 'Premium Audio', 'Fast Charging', 'Navigation'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.9,
    totalReviews: 14,
  },
  {
    owner: ownerId,
    title: 'BMW X5',
    description: 'Executive luxury SUV pairing commanding road presence, whisper-quiet cabin comfort, and versatile cargo space.',
    category: 'suv',
    brand: 'BMW',
    model: 'X5',
    year: 2023,
    fuelType: 'diesel',
    transmission: 'automatic',
    seats: 5,
    pricePerDay: 10500,
    images: [
      { url: '/vehicles/bmw.jpg', publicId: 'bmw_x5' },
    ],
    location: { address: 'Vasant Vihar', city: 'Delhi', state: 'Delhi', pincode: '110057' },
    features: ['Panoramic Sunroof', 'Navigation', 'Heated Seats', 'Ambient Lighting', 'Parking Assistant'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.8,
    totalReviews: 17,
  },
  {
    owner: ownerId,
    title: 'Toyota Innova Crysta',
    description: 'Spacious 7-seater MPV trusted across India for ultra-comfortable group travel, airport transfers, and outstation tours.',
    category: 'suv',
    brand: 'Toyota',
    model: 'Innova Crysta',
    year: 2022,
    fuelType: 'diesel',
    transmission: 'manual',
    seats: 7,
    pricePerDay: 3800,
    images: [
      { url: '/vehicles/innova.jpg', publicId: 'innova_crysta' },
    ],
    location: { address: 'MG Road', city: 'Bengaluru', state: 'Karnataka', pincode: '560001' },
    features: ['7-Seater', 'Captain Seats', 'Rear AC', 'Bluetooth', 'Airbags'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.9,
    totalReviews: 38,
  },
  {
    owner: ownerId,
    title: 'Royal Enfield Classic 350',
    description: 'Timeless cruiser motorcycle with effortless low-end torque and relaxed ergonomics for city rides and scenic road trips.',
    category: 'bike',
    brand: 'Royal Enfield',
    model: 'Classic 350',
    year: 2022,
    fuelType: 'petrol',
    transmission: 'manual',
    seats: 2,
    pricePerDay: 1200,
    images: [
      { url: '/vehicles/enfield.jpg', publicId: 're_classic_350' },
    ],
    location: { address: 'MI Road', city: 'Jaipur', state: 'Rajasthan', pincode: '302001' },
    features: ['ABS', 'Electric Start', 'Disc Brakes', 'Tripper Navigation'],
    isAvailable: true,
    status: 'approved',
    averageRating: 4.8,
    totalReviews: 45,
  },
];

const seedData = async () => {
  try {
    await connectDB();

    const vehiclesOnly = process.argv.includes('--vehicles-only');

    let admin;
    if (vehiclesOnly) {
      admin = await User.findOne({ role: 'admin' });
      if (!admin) {
        throw new Error('No admin user found. Run without --vehicles-only first.');
      }
      console.log('Replacing vehicles only (keeping users and other collections)...');
      await Vehicle.deleteMany();
    } else {
      console.log('Clearing existing data...');
      await User.deleteMany();
      await Vehicle.deleteMany();
      await Booking.deleteMany();
      await Review.deleteMany();
      await Notification.deleteMany();

      console.log('Creating users...');
      admin = await User.create({
        name: 'Admin User',
        email: 'admin@drivehub.com',
        password: 'password123',
        role: 'admin',
        phone: '9876543210',
      });

      await User.create({
        name: 'Customer User',
        email: 'customer@drivehub.com',
        password: 'password123',
        role: 'customer',
        phone: '9876543212',
      });
    }

    const vehiclesData = getRealVehicles(admin._id);
    await Vehicle.insertMany(vehiclesData);

    console.log(`Data successfully seeded with ${vehiclesData.length} real vehicles!`);
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (require.main === module) {
  seedData();
}

module.exports = { getRealVehicles };
