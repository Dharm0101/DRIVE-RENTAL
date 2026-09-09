const express = require('express');
const protect = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const {
  createOrder,
  verifyPayment,
  getPaymentHistory,
  getPayment,
} = require('../controllers/paymentController');

const router = express.Router();

router.post('/create-order', protect, authorize('customer'), createOrder);
router.post('/verify', protect, verifyPayment);
router.get('/history', protect, getPaymentHistory);
router.get('/:id', protect, getPayment);

module.exports = router;
