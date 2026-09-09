const express = require('express');
const protect = require('../middleware/auth');
const {
  toggleWishlist,
  getWishlist,
} = require('../controllers/wishlistController');

const router = express.Router();

router.post('/:vehicleId', protect, toggleWishlist);
router.get('/', protect, getWishlist);

module.exports = router;
