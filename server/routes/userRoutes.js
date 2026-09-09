const express = require('express');
const protect = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const {
  getUsers,
  getUser,
  toggleUserStatus,
  deleteUser,
  getDashboardStats,
  followOwner,
  unfollowOwner,
  getFavoriteOwners
} = require('../controllers/userController');

const router = express.Router();

// Specific routes BEFORE parameterized routes
router.get('/', protect, authorize('admin'), getUsers);
router.get('/dashboard-stats', protect, authorize('admin'), getDashboardStats);
router.get('/favorites', protect, getFavoriteOwners);
router.put('/:id/follow', protect, followOwner);
router.put('/:id/unfollow', protect, unfollowOwner);

// Parameterized routes
router.get('/:id', protect, authorize('admin'), getUser);
router.put('/:id/status', protect, authorize('admin'), toggleUserStatus);
router.delete('/:id', protect, authorize('admin'), deleteUser);

module.exports = router;
