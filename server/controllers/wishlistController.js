const Wishlist = require('../models/Wishlist');
const ApiError = require('../utils/ApiError');

/**
 * @desc    Toggle a vehicle in the user's wishlist (add/remove)
 * @route   POST /api/wishlist/:vehicleId
 * @access  Private
 */
const toggleWishlist = async (req, res, next) => {
  try {
    const { vehicleId } = req.params;

    // Find or create wishlist for the user
    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        user: req.user._id,
        vehicles: [],
      });
    }

    let added = false;

    // Check if vehicle is already in the wishlist
    const vehicleIndex = wishlist.vehicles.indexOf(vehicleId);

    if (vehicleIndex > -1) {
      // Remove from wishlist
      wishlist.vehicles.pull(vehicleId);
    } else {
      // Add to wishlist
      wishlist.vehicles.addToSet(vehicleId);
      added = true;
    }

    await wishlist.save();

    // Populate for response
    await wishlist.populate(
      'vehicles',
      'title images brand model pricePerDay category averageRating location isAvailable'
    );

    res.status(200).json({
      success: true,
      message: added
        ? 'Vehicle added to wishlist'
        : 'Vehicle removed from wishlist',
      data: {
        wishlist,
        added,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's wishlist
 * @route   GET /api/wishlist
 * @access  Private
 */
const getWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id }).populate(
      'vehicles',
      'title images brand model pricePerDay category averageRating location isAvailable'
    );

    res.status(200).json({
      success: true,
      message: 'Wishlist fetched successfully',
      data: {
        vehicles: wishlist ? wishlist.vehicles : [],
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  toggleWishlist,
  getWishlist,
};
