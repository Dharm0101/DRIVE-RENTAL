const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const Notification = require('../models/Notification');
const ApiError = require('../utils/ApiError');

const bookingPopulate = [
  { path: 'vehicle', select: 'title images brand model pricePerDay category owner' },
  { path: 'customer', select: 'name email phone avatar' },
];

const isVehicleOwner = (req, booking) => {
  const owner = booking.vehicle?.owner;
  return owner && owner.toString() === req.user._id.toString();
};

/**
 * Helper to dynamically complete past bookings
 */
const autoCompletePastBookings = async () => {
  try {
    await Booking.updateMany(
      {
        status: { $in: ['confirmed', 'active'] },
        endDate: { $lt: new Date() }
      },
      {
        $set: { status: 'completed' }
      }
    );
  } catch (error) {
    console.error('Error auto-completing past bookings:', error);
  }
};

/**
 * @desc    Create a new booking
 * @route   POST /api/bookings
 * @access  Private (customer)
 */
const createBooking = async (req, res, next) => {
  try {
    const { vehicleId, startDate, endDate } = req.body;

    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return next(new ApiError(404, 'Vehicle not found'));
    }

    if (!vehicle.isAvailable || ['pending', 'rejected'].includes(vehicle.status)) {
      return next(new ApiError(400, 'Vehicle is not currently available'));
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start >= end) {
      return next(new ApiError(400, 'End date must be after start date'));
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const startDay = new Date(start);
    startDay.setHours(0, 0, 0, 0);

    if (startDay < today) {
      return next(new ApiError(400, 'Start date cannot be in the past'));
    }

    const overlapping = await Booking.findOne({
      vehicle: vehicleId,
      status: { $in: ['pending', 'confirmed', 'active'] },
      startDate: { $lt: end },
      endDate: { $gt: start },
    });

    if (overlapping) {
      return next(new ApiError(400, 'Vehicle is already booked for the selected dates'));
    }

    const diffMs = Math.abs(end.getTime() - start.getTime());
    const totalDays = Math.max(Math.ceil(diffMs / 86400000), 1);
    const totalAmount = totalDays * vehicle.pricePerDay;

    const booking = await Booking.create({
      vehicle: vehicleId,
      customer: req.user._id,
      startDate: start,
      endDate: end,
      totalDays,
      totalAmount,
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: { booking },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get bookings for the logged-in customer
 * @route   GET /api/bookings/my-bookings
 * @access  Private (customer)
 */
const getMyBookings = async (req, res, next) => {
  try {
    await autoCompletePastBookings();
    
    const bookings = await Booking.find({ customer: req.user._id })
      .populate('vehicle', 'title images brand model pricePerDay category owner')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      message: 'Your bookings fetched successfully',
      data: { bookings },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get bookings for vehicles owned by the logged-in owner
 * @route   GET /api/bookings/owner/bookings
 * @access  Private (owner)
 */
const getOwnerBookings = async (req, res, next) => {
  try {
    await autoCompletePastBookings();
    
    const vehicles = await Vehicle.find({ owner: req.user._id }).select('_id');
    const vehicleIds = vehicles.map((vehicle) => vehicle._id);

    const bookings = vehicleIds.length
      ? await Booking.find({ vehicle: { $in: vehicleIds } })
          .populate(bookingPopulate)
          .sort('-createdAt')
      : [];

    res.status(200).json({
      success: true,
      message: 'Owner bookings fetched successfully',
      data: { bookings },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single booking by ID
 * @route   GET /api/bookings/:id
 * @access  Private (customer or admin)
 */
const getBooking = async (req, res, next) => {
  try {
    await autoCompletePastBookings();
    
    const booking = await Booking.findById(req.params.id)
      .populate('vehicle')
      .populate('customer', 'name email phone avatar')
      .populate('payment');

    if (!booking) {
      return next(new ApiError(404, 'Booking not found'));
    }

    const userId = req.user._id.toString();
    const isCustomer = booking.customer._id.toString() === userId;
    const isAdmin = req.user.role === 'admin';
    const isOwner = isVehicleOwner(req, booking);

    if (!isCustomer && !isAdmin && !isOwner) {
      return next(new ApiError(403, 'You are not authorized to view this booking'));
    }

    res.status(200).json({
      success: true,
      message: 'Booking fetched successfully',
      data: { booking },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Confirm a booking
 * @route   PUT /api/bookings/:id/confirm
 * @access  Private (owner or admin)
 */
const confirmBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id).populate(bookingPopulate);

    if (!booking) {
      return next(new ApiError(404, 'Booking not found'));
    }

    if (req.user.role !== 'admin' && !isVehicleOwner(req, booking)) {
      return next(new ApiError(403, 'You are not authorized to confirm this booking'));
    }

    if (booking.status !== 'pending') {
      return next(new ApiError(400, `Cannot confirm a booking with status "${booking.status}"`));
    }

    if (booking.paymentStatus !== 'paid') {
      return next(new ApiError(400, 'Cannot confirm booking until payment is completed'));
    }

    booking.status = 'confirmed';
    await booking.save();
    await booking.populate(bookingPopulate);

    await Notification.create({
      user: booking.customer._id || booking.customer,
      type: 'booking',
      title: 'Booking Confirmed',
      message: `Your booking for "${booking.vehicle.title}" has been confirmed.`,
      link: '/customer/my-bookings',
    });

    const { sendEmail, bookingConfirmationEmail } = require('../services/emailService');
    if (bookingConfirmationEmail && booking.customer.email) {
      const { subject, html } = bookingConfirmationEmail(booking);
      sendEmail(booking.customer.email, subject, html).catch(err => console.error(err));
    }

    res.status(200).json({
      success: true,
      message: 'Booking confirmed successfully',
      data: { booking },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Cancel a booking
 * @route   PUT /api/bookings/:id/cancel
 * @access  Private (customer or admin)
 */
const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id).populate(bookingPopulate);

    if (!booking) {
      return next(new ApiError(404, 'Booking not found'));
    }

    if (!['pending', 'confirmed'].includes(booking.status)) {
      return next(new ApiError(400, `Cannot cancel a booking with status "${booking.status}"`));
    }

    const userId = req.user._id.toString();
    const customerId = booking.customer?._id?.toString() || booking.customer?.toString();
    const isCustomer = customerId === userId;
    const isAdmin = req.user.role === 'admin';
    const isOwner = isVehicleOwner(req, booking);

    if (!isCustomer && !isAdmin && !isOwner) {
      return next(new ApiError(403, 'You are not authorized to cancel this booking'));
    }

    booking.status = 'cancelled';

    const wasPaid = booking.paymentStatus === 'paid';

    if (wasPaid) {
      booking.paymentStatus = 'refunded';

      // Update the Payment record to reflect the refund
      const Payment = require('../models/Payment');
      if (booking.payment) {
        await Payment.findByIdAndUpdate(booking.payment, { status: 'refunded' });
      }
    }

    await booking.save();
    await booking.populate(bookingPopulate);

    if (isAdmin || isOwner) {
      // Send booking rejected notification
      await Notification.create({
        user: booking.customer._id || booking.customer,
        type: 'booking',
        title: 'Booking Rejected',
        message: `Your booking for "${booking.vehicle.title}" has been rejected by the owner.`,
        link: '/customer/my-bookings',
      });

      // Send refund notification if the customer had paid
      if (wasPaid) {
        await Notification.create({
          user: booking.customer._id || booking.customer,
          type: 'payment',
          title: 'Refund Initiated',
          message: `Your payment of ₹${booking.totalAmount.toLocaleString('en-IN')} for "${booking.vehicle.title}" will be refunded to your original payment method.`,
          link: '/customer/my-bookings',
        });
      }
    }

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully',
      data: { booking },
    });
  } catch (error) {
    next(error);
  }
};


/**
 * @desc    Complete a booking
 * @route   PUT /api/bookings/:id/complete
 * @access  Private (owner or admin)
 */
const completeBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id).populate(bookingPopulate);

    if (!booking) {
      return next(new ApiError(404, 'Booking not found'));
    }

    if (req.user.role !== 'admin' && !isVehicleOwner(req, booking)) {
      return next(new ApiError(403, 'You are not authorized to complete this booking'));
    }

    if (!['confirmed', 'active'].includes(booking.status)) {
      return next(new ApiError(400, `Cannot complete a booking with status "${booking.status}"`));
    }

    booking.status = 'completed';
    await booking.save();
    await booking.populate(bookingPopulate);

    res.status(200).json({
      success: true,
      message: 'Booking completed successfully',
      data: { booking },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Extend a booking
 * @route   PUT /api/bookings/:id/extend
 * @access  Private (customer)
 */
const extendBooking = async (req, res, next) => {
  try {
    const { newEndDate } = req.body;
    
    if (!newEndDate) {
      return next(new ApiError(400, 'New end date is required'));
    }

    const booking = await Booking.findById(req.params.id).populate('vehicle');

    if (!booking) {
      return next(new ApiError(404, 'Booking not found'));
    }

    if (booking.customer.toString() !== req.user._id.toString()) {
      return next(new ApiError(403, 'You are not authorized to extend this booking'));
    }

    if (!['pending', 'confirmed', 'active'].includes(booking.status)) {
      return next(new ApiError(400, `Cannot extend a booking with status "${booking.status}"`));
    }

    const nEndDate = new Date(newEndDate);
    const currentEndDate = new Date(booking.endDate);

    if (nEndDate <= currentEndDate) {
      return next(new ApiError(400, 'New end date must be after the current end date'));
    }

    // Check for overlapping bookings in the extended period
    const overlapping = await Booking.findOne({
      vehicle: booking.vehicle._id,
      status: { $in: ['pending', 'confirmed', 'active'] },
      _id: { $ne: booking._id }, // exclude current booking
      startDate: { $lt: nEndDate },
      endDate: { $gt: currentEndDate },
    });

    if (overlapping) {
      return next(new ApiError(400, 'Vehicle is already booked for the extended dates'));
    }

    // Recalculate days and pricing
    const diffMs = Math.abs(nEndDate.getTime() - booking.startDate.getTime());
    const totalDays = Math.max(Math.ceil(diffMs / 86400000), 1);
    const totalAmount = totalDays * booking.vehicle.pricePerDay;

    booking.endDate = nEndDate;
    booking.totalDays = totalDays;
    booking.totalAmount = totalAmount;
    
    // If they had already paid, change to pending so they can pay the difference
    // Note: The UI will prompt them to pay the new total amount. 
    // In a real system, you'd calculate the difference and create a new payment record.
    booking.paymentStatus = 'pending';

    await booking.save();
    
    // Refresh populate
    await booking.populate(bookingPopulate);

    res.status(200).json({
      success: true,
      message: 'Booking extended successfully',
      data: { booking },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all bookings (admin)
 * @route   GET /api/bookings/admin/all
 * @access  Private (admin)
 */
const getAllBookings = async (req, res, next) => {
  try {
    await autoCompletePastBookings();
    
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const [bookings, total] = await Promise.all([
      Booking.find()
        .populate('vehicle', 'title images brand model pricePerDay category')
        .populate('customer', 'name email phone avatar')
        .sort('-createdAt')
        .skip(skip)
        .limit(limit),
      Booking.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      message: 'All bookings fetched successfully',
      data: {
        bookings,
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
 * @desc    Get booked date ranges for a vehicle
 * @route   GET /api/bookings/vehicle/:vehicleId/booked-dates
 * @access  Public
 */
const getBookedDates = async (req, res, next) => {
  try {
    const bookings = await Booking.find({
      vehicle: req.params.vehicleId,
      status: { $in: ['pending', 'confirmed', 'active'] },
    }).select('startDate endDate status');

    // Build an array of individual booked dates
    const bookedDates = [];
    bookings.forEach((booking) => {
      const start = new Date(booking.startDate);
      const end = new Date(booking.endDate);
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        bookedDates.push(new Date(d).toISOString().split('T')[0]);
      }
    });

    // Check if the vehicle is currently rented right now
    const now = new Date();
    const currentBooking = bookings.find(
      (b) => ['confirmed', 'active'].includes(b.status) && new Date(b.startDate) <= now && new Date(b.endDate) >= now
    );

    res.status(200).json({
      success: true,
      data: {
        bookedDates: [...new Set(bookedDates)], // remove duplicates
        isCurrentlyRented: !!currentBooking,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getOwnerBookings,
  getBooking,
  confirmBooking,
  cancelBooking,
  completeBooking,
  extendBooking,
  getAllBookings,
  getBookedDates,
};
