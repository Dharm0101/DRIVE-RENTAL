const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      required: [true, 'Review must reference a vehicle'],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Review must reference a user'],
    },
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      required: [true, 'Review must reference a booking'],
    },
    rating: {
      type: Number,
      required: [true, 'Please provide a rating'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
    comment: {
      type: String,
      required: [true, 'Please provide a comment'],
      trim: true,
      maxlength: [500, 'Comment cannot exceed 500 characters'],
    },
  },
  {
    timestamps: true,
  }
);

// One review per user per vehicle
reviewSchema.index({ vehicle: 1, user: 1 }, { unique: true });

/**
 * Static method to update vehicle averageRating and totalReviews
 * @param {ObjectId} vehicleId - The vehicle to update
 */
reviewSchema.statics.calcAverageRating = async function (vehicleId) {
  const stats = await this.aggregate([
    { $match: { vehicle: vehicleId } },
    {
      $group: {
        _id: '$vehicle',
        avgRating: { $avg: '$rating' },
        numReviews: { $sum: 1 },
      },
    },
  ]);

  if (stats.length > 0) {
    await mongoose.model('Vehicle').findByIdAndUpdate(vehicleId, {
      averageRating: Math.round(stats[0].avgRating * 10) / 10,
      totalReviews: stats[0].numReviews,
    });
  } else {
    await mongoose.model('Vehicle').findByIdAndUpdate(vehicleId, {
      averageRating: 0,
      totalReviews: 0,
    });
  }
};

// Update vehicle rating after saving a review
reviewSchema.post('save', async function () {
  await this.constructor.calcAverageRating(this.vehicle);
});

// Update vehicle rating after deleting a review
reviewSchema.post('findOneAndDelete', async function (doc) {
  if (doc) {
    await doc.constructor.calcAverageRating(doc.vehicle);
  }
});

module.exports = mongoose.model('Review', reviewSchema);
