const express = require('express');
const protect = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { uploadImages } = require('../middleware/upload');
const {
  createVehicle,
  getVehicles,
  getVehicle,
  updateVehicle,
  deleteVehicle,
  getMyVehicles,
  getPendingVehicles,
  approveVehicle,
} = require('../controllers/vehicleController');

const router = express.Router();

// Public routes
router.get('/', getVehicles);

// Specific protected routes must be defined before /:id
router.get('/my/vehicles', protect, authorize('owner'), getMyVehicles);
router.get('/pending/all', protect, authorize('admin'), getPendingVehicles);
router.put('/:id/approve', protect, authorize('admin'), approveVehicle);

router.get('/:id', getVehicle);

// Owner/admin routes
router.post('/', protect, authorize('owner', 'admin'), uploadImages, createVehicle);
router.put('/:id', protect, authorize('owner', 'admin'), uploadImages, updateVehicle);
router.delete('/:id', protect, authorize('owner', 'admin'), deleteVehicle);

module.exports = router;
