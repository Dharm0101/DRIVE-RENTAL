const express = require('express');
const protect = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const {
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
} = require('../controllers/bookingController');

const router = express.Router();

// Specific routes BEFORE parameterized routes
router.post('/', protect, authorize('customer'), createBooking);
router.get('/my-bookings', protect, authorize('customer'), getMyBookings);
router.get('/owner/bookings', protect, authorize('owner'), getOwnerBookings);
router.get('/admin/all', protect, authorize('admin'), getAllBookings);
router.get('/vehicle/:vehicleId/booked-dates', getBookedDates);

// Parameterized routes
router.get('/:id', protect, getBooking);
router.put('/:id/confirm', protect, authorize('owner', 'admin'), confirmBooking);
router.put('/:id/cancel', protect, cancelBooking); // admin or customer
router.put('/:id/complete', protect, authorize('owner', 'admin'), completeBooking);
router.put('/:id/extend', protect, authorize('customer'), extendBooking);

module.exports = router;

