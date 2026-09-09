const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const Notification = require('../models/Notification');
const paymentService = require('../services/paymentService');
const ApiError = require('../utils/ApiError');

/**
 * @desc    Create a Razorpay order for a booking
 * @route   POST /api/payments/create-order
 * @access  Private (customer)
 */
const createOrder = async (req, res, next) => {
  try {
    const { bookingId } = req.body;

    if (!bookingId) {
      return next(new ApiError(400, 'Booking ID is required'));
    }

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return next(new ApiError(404, 'Booking not found'));
    }

    // Verify the customer
    if (booking.customer.toString() !== req.user._id.toString()) {
      return next(
        new ApiError(403, 'You can only pay for your own bookings')
      );
    }

    // Verify booking status
    if (booking.status !== 'pending') {
      return next(
        new ApiError(400, `Cannot create payment for a booking with status "${booking.status}"`)
      );
    }

    if (booking.paymentStatus !== 'pending') {
      return next(
        new ApiError(400, 'Payment has already been initiated for this booking')
      );
    }

    // Create Mock payment order
    const order = await paymentService.createOrder(booking.totalAmount);

    // Create Payment record
    const payment = await Payment.create({
      booking: booking._id,
      user: req.user._id,
      razorpayOrderId: order.id,
      amount: booking.totalAmount,
      currency: order.currency,
      status: 'created',
    });

    // Update booking with payment reference
    booking.payment = payment._id;
    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Payment order created successfully',
      data: {
        order: {
          id: order.id,
          amount: order.amount,
          currency: order.currency,
        },
        payment: payment._id,
        key: process.env.RAZORPAY_KEY_ID || 'rzp_test_mockkey',
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Verify Razorpay payment after completion
 * @route   POST /api/payments/verify
 * @access  Private
 */
const verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return next(new ApiError(400, 'Missing payment verification details'));
    }

    // Verify the signature
    const isValid = paymentService.verifySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    // Find the payment record
    const payment = await Payment.findOne({
      razorpayOrderId: razorpay_order_id,
    });

    if (!payment) {
      return next(new ApiError(404, 'Payment record not found'));
    }

    if (isValid) {
      // Update payment
      payment.razorpayPaymentId = razorpay_payment_id;
      payment.razorpaySignature = razorpay_signature;
      payment.status = 'paid';
      await payment.save();

      // Update booking payment status
      const booking = await Booking.findById(payment.booking).populate(
        'vehicle',
        'title owner'
      ).populate('customer', 'email name');

      if (booking) {
        booking.paymentStatus = 'paid';
        await booking.save();

        if (booking.vehicle?.owner) {
          await Notification.create({
            user: booking.vehicle.owner,
            type: 'payment',
            title: 'Payment Received',
            message: `Payment of Rs ${payment.amount.toLocaleString('en-IN')} received for booking of "${booking.vehicle.title}".`,
            link: '/owner/bookings',
          });

          const { paymentReceivedEmail, sendEmail } = require('../services/emailService');
          const ownerUser = await require('../models/User').findById(booking.vehicle.owner);
          if (ownerUser && ownerUser.email && paymentReceivedEmail) {
            const { subject, html } = paymentReceivedEmail(payment, booking);
            sendEmail(ownerUser.email, subject, html).catch(err => console.error(err));
          }
        }
        
        // Send email receipt to customer
        if (booking.customer && booking.customer.email) {
          const { sendEmail, paymentReceiptEmail } = require('../services/emailService');
          const { subject, html } = paymentReceiptEmail(payment);
          
          // Send asynchronously without blocking the response
          sendEmail(booking.customer.email, subject, html).catch(err => {
            console.error('Failed to send payment receipt email:', err);
          });
        }
      }

      res.status(200).json({
        success: true,
        message: 'Payment verified successfully',
        data: { payment },
      });
    } else {
      // Signature invalid
      payment.status = 'failed';
      await payment.save();

      return next(new ApiError(400, 'Payment verification failed. Invalid signature.'));
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get payment history for the logged-in user
 * @route   GET /api/payments/history
 * @access  Private
 */
const getPaymentHistory = async (req, res, next) => {
  try {
    const payments = await Payment.find({ user: req.user._id })
      .populate({
        path: 'booking',
        select: 'vehicle startDate endDate totalAmount status',
        populate: {
          path: 'vehicle',
          select: 'title',
        },
      })
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      message: 'Payment history fetched successfully',
      data: { payments },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single payment by ID
 * @route   GET /api/payments/:id
 * @access  Private
 */
const getPayment = async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id).populate({
      path: 'booking',
      populate: {
        path: 'vehicle',
        select: 'title images brand model',
      },
    });

    if (!payment) {
      return next(new ApiError(404, 'Payment not found'));
    }

    // Verify the user is the payment owner or admin
    if (
      payment.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return next(
        new ApiError(403, 'You are not authorized to view this payment')
      );
    }

    res.status(200).json({
      success: true,
      message: 'Payment fetched successfully',
      data: { payment },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  verifyPayment,
  getPaymentHistory,
  getPayment,
};
