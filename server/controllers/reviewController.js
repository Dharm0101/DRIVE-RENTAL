const Review = require('../models/Review');
const Vehicle = require('../models/Vehicle');
const Booking = require('../models/Booking');
const ApiError = require('../utils/ApiError');

/**
 * @desc    Create a review for a vehicle
 * @route   POST /api/reviews
 * @access  Private (customer)
 */
const createReview = async (req, res, next) => {
  try {
    const { vehicleId, rating, comment } = req.body;

    if (!vehicleId || !rating || !comment) {
      return next(
        new ApiError(400, 'Vehicle ID, rating, and comment are required')
      );
    }

    // Check if the user has a completed booking for this vehicle
    const completedBooking = await Booking.findOne({
      vehicle: vehicleId,
      customer: req.user._id,
      status: 'completed',
    });

    if (!completedBooking) {
      return next(
        new ApiError(
          400,
          'You can only review vehicles you have rented and completed a booking for'
        )
      );
    }

    // Check if already reviewed
    const existingReview = await Review.findOne({
      vehicle: vehicleId,
      user: req.user._id,
    });

    if (existingReview) {
      return next(
        new ApiError(400, 'You have already reviewed this vehicle')
      );
    }

    // Create review
    const review = await Review.create({
      vehicle: vehicleId,
      user: req.user._id,
      booking: completedBooking._id,
      rating: parseInt(rating, 10),
      comment,
    });

    // The post('save') hook on the Review model automatically recalculates
    // vehicle averageRating and totalReviews via calcAverageRating

    // Populate user info for response
    await review.populate('user', 'name avatar');

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      data: { review },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all reviews for a vehicle
 * @route   GET /api/reviews/vehicle/:vehicleId
 * @access  Public
 */
const getVehicleReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ vehicle: req.params.vehicleId })
      .populate('user', 'name avatar')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      message: 'Reviews fetched successfully',
      data: { reviews },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a review
 * @route   DELETE /api/reviews/:id
 * @access  Private (customer - own review only)
 */
const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return next(new ApiError(404, 'Review not found'));
    }

    // Verify the user owns this review
    if (review.user.toString() !== req.user._id.toString()) {
      return next(
        new ApiError(403, 'You can only delete your own reviews')
      );
    }

    const vehicleId = review.vehicle;

    // Delete the review (triggers findOneAndDelete hook for rating recalc)
    await Review.findOneAndDelete({ _id: review._id });

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReview,
  getVehicleReviews,
  deleteReview,
};
