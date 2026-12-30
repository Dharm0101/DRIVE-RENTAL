const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const Notification = require('../models/Notification');
const ApiError = require('../utils/ApiError');

/**
 * @desc    Get all users (admin) with filtering and pagination
 * @route   GET /api/users
 * @access  Private (admin)
 */
const getUsers = async (req, res, next) => {
  try {
    const { role, search, page: pageQuery, limit: limitQuery } = req.query;

    const filter = {};

    if (role) {
      filter.role = role;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const page = parseInt(pageQuery, 10) || 1;
    const limit = parseInt(limitQuery, 10) || 10;
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find(filter).sort('-createdAt').skip(skip).limit(limit),
      User.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: 'Users fetched successfully',
      data: {
        users,
        page,
        pages: Math.ceil(total / limit),
        total,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single user with counts (admin)
 * @route   GET /api/users/:id
 * @access  Private (admin)
 */
const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }

    // Get vehicle and booking counts for this user
    const ownedVehicleIds = await Vehicle.find({ owner: user._id }).distinct('_id');
    const [vehicleCount, bookingCount] = [
      ownedVehicleIds.length,
      await Booking.countDocuments({
        $or: [
          { customer: user._id },
          ...(ownedVehicleIds.length ? [{ vehicle: { $in: ownedVehicleIds } }] : []),
        ],
      }),
    ];

    res.status(200).json({
      success: true,
      message: 'User fetched successfully',
      data: {
        user,
        vehicleCount,
        bookingCount,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle user active status (admin)
 * @route   PUT /api/users/:id/status
 * @access  Private (admin)
 */
const toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }

    // Prevent admin from deactivating themselves
    if (user._id.toString() === req.user._id.toString()) {
      return next(new ApiError(400, 'You cannot deactivate your own account'));
    }

    user.isActive = !user.isActive;
    await user.save({ validateBeforeSave: false });

    // Notify the user
    await Notification.create({
      user: user._id,
      type: 'system',
      title: user.isActive ? 'Account Activated' : 'Account Deactivated',
      message: user.isActive
        ? 'Your account has been activated by the admin. You can now use all features.'
        : 'Your account has been deactivated by the admin. Please contact support for assistance.',
    });

    res.status(200).json({
      success: true,
      message: `User ${user.isActive ? 'activated' : 'deactivated'} successfully`,
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a user (admin)
 * @route   DELETE /api/users/:id
 * @access  Private (admin)
 */
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }

    // Prevent admin from deleting themselves
    if (user._id.toString() === req.user._id.toString()) {
      return next(new ApiError(400, 'You cannot delete your own account'));
    }

    // Delete user's vehicles (optional cleanup)
    await Vehicle.deleteMany({ owner: user._id });

    // Delete user's notifications
    await Notification.deleteMany({ user: user._id });

    // Delete the user
    await User.findByIdAndDelete(user._id);

    res.status(200).json({
      success: true,
      message: 'User and associated data deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get admin dashboard stats
 * @route   GET /api/users/dashboard-stats
 * @access  Private (admin)
 */
const getDashboardStats = async (req, res, next) => {
  try {
    // Total users by role
    const usersByRole = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } },
    ]);

    // Total vehicles by approval status
    const vehiclesByStatus = await Vehicle.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Total bookings by status
    const bookingsByStatus = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Total revenue (sum of paid payments)
    const revenueResult = await Payment.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, totalRevenue: { $sum: '$amount' } } },
    ]);
    const totalRevenue =
      revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    // Recent 10 bookings
    const recentBookings = await Booking.find()
      .populate('vehicle', 'title brand model')
      .populate('customer', 'name email')
      .sort('-createdAt')
      .limit(10);

    // Monthly revenue for last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyRevenue = await Payment.aggregate([
      {
        $match: {
          status: 'paid',
          createdAt: { $gte: sixMonthsAgo },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          revenue: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // Format aggregation results into objects
    const formatAggregation = (arr) => {
      const result = {};
      arr.forEach((item) => {
        result[item._id || 'unknown'] = item.count;
      });
      return result;
    };

    res.status(200).json({
      success: true,
      message: 'Dashboard stats fetched successfully',
      data: {
        users: formatAggregation(usersByRole),
        vehicles: formatAggregation(vehiclesByStatus),
        bookings: formatAggregation(bookingsByStatus),
        totalRevenue,
        recentBookings,
        monthlyRevenue,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Follow an owner
 * @route   PUT /api/users/:id/follow
 * @access  Private
 */
const followOwner = async (req, res, next) => {
  try {
    const ownerToFollow = await User.findById(req.params.id);
    if (!ownerToFollow || ownerToFollow.role !== 'owner') {
      return next(new ApiError(404, 'Owner not found'));
    }

    if (req.user._id.toString() === ownerToFollow._id.toString()) {
      return next(new ApiError(400, 'You cannot follow yourself'));
    }

    const user = await User.findById(req.user._id);
    if (user.following && user.following.includes(ownerToFollow._id)) {
      return next(new ApiError(400, 'You are already following this owner'));
    }

    user.following = user.following || [];
    user.following.push(ownerToFollow._id);
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      message: 'Successfully followed owner',
      data: { following: user.following }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Unfollow an owner
 * @route   PUT /api/users/:id/unfollow
 * @access  Private
 */
const unfollowOwner = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (!user.following || !user.following.includes(req.params.id)) {
      return next(new ApiError(400, 'You are not following this owner'));
    }

    user.following = user.following.filter(id => id.toString() !== req.params.id);
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      message: 'Successfully unfollowed owner',
      data: { following: user.following }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get favorite owners
 * @route   GET /api/users/favorites
 * @access  Private
 */
const getFavoriteOwners = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'following',
      select: 'name email avatar phone'
    });

    res.status(200).json({
      success: true,
      data: { favorites: user.following || [] }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  getUser,
  toggleUserStatus,
  deleteUser,
  getDashboardStats,
  followOwner,
  unfollowOwner,
  getFavoriteOwners
};
