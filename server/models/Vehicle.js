const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    title: {
      type: String,
      required: [true, 'Please provide a vehicle title'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      enum: {
        values: ['car', 'suv', 'sedan', 'luxury', 'hatchback', 'bike'],
        message: 'Category must be car, suv, sedan, luxury, hatchback, or bike',
      },
    },
    brand: {
      type: String,
      required: [true, 'Please provide the brand'],
      trim: true,
    },
    model: {
      type: String,
      required: [true, 'Please provide the model'],
      trim: true,
    },
    year: {
      type: Number,
      required: [true, 'Please provide the year'],
      min: [1990, 'Year must be 1990 or later'],
      max: [new Date().getFullYear() + 1, 'Year cannot be in the future'],
    },
    fuelType: {
      type: String,
      required: [true, 'Please provide the fuel type'],
      enum: {
        values: ['petrol', 'diesel', 'electric', 'hybrid', 'cng'],
        message: 'Fuel type must be petrol, diesel, electric, hybrid, or cng',
      },
    },
    transmission: {
      type: String,
      required: [true, 'Please provide the transmission type'],
      enum: {
        values: ['manual', 'automatic'],
        message: 'Transmission must be manual or automatic',
      },
    },
    seats: {
      type: Number,
      required: [true, 'Please provide the number of seats'],
      min: [1, 'Seats must be at least 1'],
      max: [50, 'Seats cannot exceed 50'],
    },
    pricePerDay: {
      type: Number,
      required: [true, 'Please provide the price per day'],
      min: [0, 'Price cannot be negative'],
    },
    images: [
      {
        url: { type: String, required: true },
        publicId: { type: String, required: true },
      },
    ],
    location: {
      address: {
        type: String,
        required: [true, 'Please provide the address'],
      },
      city: {
        type: String,
        required: [true, 'Please provide the city'],
        trim: true,
      },
      state: {
        type: String,
        required: [true, 'Please provide the state'],
        trim: true,
      },
      pincode: {
        type: String,
        required: [true, 'Please provide the pincode'],
        trim: true,
      },
    },
    features: [
      {
        type: String,
        trim: true,
      },
    ],
    isAvailable: {
      type: Boolean,
      default: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'approved',
    },

    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient querying
vehicleSchema.index({ category: 1 });
vehicleSchema.index({ 'location.city': 1 });
vehicleSchema.index({ pricePerDay: 1 });
vehicleSchema.index({ isAvailable: 1 });
vehicleSchema.index({ owner: 1 });
vehicleSchema.index({ status: 1 });

module.exports = mongoose.model('Vehicle', vehicleSchema);
