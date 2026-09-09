const express = require('express');
const protect = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const {
  createReview,
  getVehicleReviews,
  deleteReview,
} = require('../controllers/reviewController');

const router = express.Router();

router.post('/', protect, authorize('customer'), createReview);
router.get('/vehicle/:vehicleId', getVehicleReviews);
router.delete('/:id', protect, authorize('customer'), deleteReview);

module.exports = router;
