const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Vehicle = require('../models/Vehicle');
const connectDB = require('../config/db');

dotenv.config();

const vehicles = [
  {
    title: 'Tesla Model S',
    description: 'A premium electric sedan with self-driving capabilities and extreme performance.',
    category: 'car',
    brand: 'Tesla',
    model: 'Model S',
    year: 2022,
    fuelType: 'electric',
    transmission: 'automatic',
    seats: 5,
    pricePerDay: 5000,
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/2018_Tesla_Model_S_75D.jpg/1200px-2018_Tesla_Model_S_75D.jpg',
        publicId: 'tesla-s'
      }
    ],
    location: {
      address: 'Connaught Place',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110001'
    },
    features: ['Autopilot', 'Sunroof', 'Leather Seats'],
    isAvailable: true,
    averageRating: 4.8,
    totalReviews: 12
  },
  {
    title: 'Mahindra Thar',
    description: 'An iconic off-roader SUV perfect for adventures.',
    category: 'suv',
    brand: 'Mahindra',
    model: 'Thar',
    year: 2023,
    fuelType: 'diesel',
    transmission: 'automatic',
    seats: 4,
    pricePerDay: 3500,
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/2020_Mahindra_Thar_LX.jpg/1200px-2020_Mahindra_Thar_LX.jpg',
        publicId: 'thar-suv'
      }
    ],
    location: {
      address: 'Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050'
    },
    features: ['4x4', 'Convertible Top', 'Alloy Wheels'],
    isAvailable: true,
    averageRating: 4.5,
    totalReviews: 8
  },
  {
    title: 'Toyota Innova Crysta',
    description: 'The ultimate family MVP for comfortable long drives.',
    category: 'suv',
    brand: 'Toyota',
    model: 'Innova Crysta',
    year: 2021,
    fuelType: 'diesel',
    transmission: 'manual',
    seats: 7,
    pricePerDay: 4000,
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/2016_Toyota_Innova_2.0_G_wagon_%282017-09-29%29.jpg/1200px-2016_Toyota_Innova_2.0_G_wagon_%282017-09-29%29.jpg',
        publicId: 'innova'
      }
    ],
    location: {
      address: 'MG Road',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001'
    },
    features: ['7-Seater', 'Rear AC', 'Bluetooth'],
    isAvailable: true,
    averageRating: 4.9,
    totalReviews: 20
  },
  {
    title: 'BMW X5',
    description: 'Luxury SUV combining elegant design with powerful performance.',
    category: 'suv',
    brand: 'BMW',
    model: 'X5',
    year: 2023,
    fuelType: 'diesel',
    transmission: 'automatic',
    seats: 5,
    pricePerDay: 8000,
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/BMW_X5_xDrive40i_G05_IMG_0392.jpg/1200px-BMW_X5_xDrive40i_G05_IMG_0392.jpg',
        publicId: 'bmw-x5'
      }
    ],
    location: {
      address: 'Cyber Hub',
      city: 'Gurgaon',
      state: 'Haryana',
      pincode: '122002'
    },
    features: ['Panoramic Sunroof', 'Navigation', 'Heated Seats'],
    isAvailable: true,
    averageRating: 4.7,
    totalReviews: 15
  },
  {
    title: 'Honda City',
    description: 'A reliable and comfortable sedan for city and highway drives.',
    category: 'car',
    brand: 'Honda',
    model: 'City',
    year: 2022,
    fuelType: 'petrol',
    transmission: 'automatic',
    seats: 5,
    pricePerDay: 2500,
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/2020_Honda_City_1.5_RS_sedan_%28GN5%2C_20210214%29.jpg/1200px-2020_Honda_City_1.5_RS_sedan_%28GN5%2C_20210214%29.jpg',
        publicId: 'honda-city'
      }
    ],
    location: {
      address: 'Kalyani Nagar',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411014'
    },
    features: ['Cruise Control', 'Reverse Camera', 'Apple CarPlay'],
    isAvailable: true,
    averageRating: 4.6,
    totalReviews: 32
  },
  {
    title: 'Royal Enfield Classic 350',
    description: 'The iconic cruiser bike for the ultimate riding experience.',
    category: 'bike',
    brand: 'Royal Enfield',
    model: 'Classic 350',
    year: 2021,
    fuelType: 'petrol',
    transmission: 'manual',
    seats: 2,
    pricePerDay: 1200,
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Royal_Enfield_Classic_350.jpg/1200px-Royal_Enfield_Classic_350.jpg',
        publicId: 're-classic'
      }
    ],
    location: {
      address: 'Candolim',
      city: 'Goa',
      state: 'Goa',
      pincode: '403515'
    },
    features: ['ABS', 'Electric Start', 'Alloy Wheels'],
    isAvailable: true,
    averageRating: 4.8,
    totalReviews: 45
  }
];

const seedVehicles = async () => {
  try {
    await connectDB();
    await Vehicle.deleteMany(); // Clear existing vehicles
    console.log('Cleared existing vehicles...');
    
    await Vehicle.insertMany(vehicles);
    console.log('Successfully seeded vehicles!');
    
    process.exit();
  } catch (error) {
    console.error('Error seeding vehicles:', error);
    process.exit(1);
  }
};

seedVehicles();
