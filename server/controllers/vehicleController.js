const Vehicle = require('../models/Vehicle');
const Booking = require('../models/Booking');
const Review = require('../models/Review');
const Wishlist = require('../models/Wishlist');
const path = require('path');
const ApiError = require('../utils/ApiError');
const fs = require('fs');

/**
 * Helper to clean up temp files after upload
 */
const cleanUpFiles = (files) => {
  if (!files || !files.length) return;
  files.forEach((file) => {
    fs.unlink(file.path, (err) => {
      if (err) console.error('Error removing temp file:', err.message);
    });
  });
};

const parseJsonField = (value, fallback = {}) => {
  if (!value) return fallback;
  if (typeof value !== 'string') return value;

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

const getLocationFromBody = (body, currentLocation = {}) => {
  const location = parseJsonField(body.location, {});

  return {
    address: body.address || location.address || currentLocation.address,
    city: body.city || location.city || currentLocation.city,
    state: body.state || location.state || currentLocation.state,
    pincode:
      body.pincode ||
      body.zipCode ||
      location.pincode ||
      location.zipCode ||
      currentLocation.pincode,
  };
};

const getVehicleOwnerId = (vehicle) =>
  vehicle.owner?._id?.toString() || vehicle.owner?.toString();

const canManageVehicle = (req, vehicle) =>
  req.user.role === 'admin' ||
  (req.user.role === 'owner' && getVehicleOwnerId(vehicle) === req.user._id.toString());

/**
 * @desc    Create a new vehicle listing
 * @route   POST /api/vehicles
 * @access  Private (admin or owner)
 */
const createVehicle = async (req, res, next) => {
  try {
    const {
      title, description, category, brand, model,
      year, fuelType, transmission, seats, pricePerDay,
      features,
    } = req.body;

    // Upload images to Cloudinary
    const images = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const ext = path.extname(file.path) || '.jpg';
        const newFileName = `vehicle_${Date.now()}_${Math.floor(Math.random() * 1000)}${ext}`;
        const newPath = path.join(__dirname, '..', 'uploads', newFileName);
        fs.copyFileSync(file.path, newPath);
        
        images.push({ url: `/uploads/${newFileName}`, publicId: newFileName });
      }
      cleanUpFiles(req.files);
    }

    // Parse features
    let parsedFeatures = [];
    if (features) {
      if (typeof features === 'string') {
        try {
          parsedFeatures = JSON.parse(features);
        } catch {
          parsedFeatures = features.split(',').map((f) => f.trim()).filter(Boolean);
        }
      } else if (Array.isArray(features)) {
        parsedFeatures = features;
      }
    }

    const location = getLocationFromBody(req.body);

    const vehicle = await Vehicle.create({
      title, description, category, brand, model,
      year: parseInt(year, 10),
      fuelType, transmission,
      seats: parseInt(seats, 10),
      pricePerDay: parseFloat(pricePerDay),
      images,
      location,
      features: parsedFeatures,
      owner: req.user.role === 'owner' ? req.user._id : req.body.owner || req.user._id,
      status: 'approved',
      isAvailable: true,
    });

    res.status(201).json({
      success: true,
      message: 'Vehicle added successfully.',
      data: { vehicle },
    });
  } catch (error) {
    cleanUpFiles(req.files);
    next(error);
  }
};

/**
 * @desc    Get all vehicles with filters
 * @route   GET /api/vehicles
 * @access  Public
 */
const getVehicles = async (req, res, next) => {
  try {
    const {
      category, minPrice, maxPrice, city, fuelType,
      transmission, search, sort, page: pageQuery, limit: limitQuery,
    } = req.query;

    const filter = {
      isAvailable: true,
      $and: [
        { $or: [{ status: 'approved' }, { status: { $exists: false } }] },
      ],
    };

    if (category) filter.category = category;
    if (fuelType) filter.fuelType = fuelType;
    if (transmission) filter.transmission = transmission;
    if (city) filter['location.city'] = { $regex: city, $options: 'i' };

    if (minPrice || maxPrice) {
      filter.pricePerDay = {};
      if (minPrice) filter.pricePerDay.$gte = parseFloat(minPrice);
      if (maxPrice) filter.pricePerDay.$lte = parseFloat(maxPrice);
    }

    if (search) {
      filter.$and.push({
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { brand: { $regex: search, $options: 'i' } },
          { model: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ],
      });
    }

    const page = parseInt(pageQuery, 10) || 1;
    const limit = parseInt(limitQuery, 10) || 12;
    const skip = (page - 1) * limit;
    const sortOption = sort || '-createdAt';

    const [vehicles, total] = await Promise.all([
      Vehicle.find(filter)
        .populate('owner', 'name email phone')
        .sort(sortOption)
        .skip(skip)
        .limit(limit),
      Vehicle.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: 'Vehicles fetched successfully',
      data: { vehicles, page, pages: Math.ceil(total / limit), total },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single vehicle by ID
 * @route   GET /api/vehicles/:id
 * @access  Public
 */
const getVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id).populate(
      'owner',
      'name email phone'
    );

    if (!vehicle) {
      return next(new ApiError(404, 'Vehicle not found'));
    }

    res.status(200).json({
      success: true,
      message: 'Vehicle fetched successfully',
      data: { vehicle },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update vehicle
 * @route   PUT /api/vehicles/:id
 * @access  Private (admin or owner)
 */
const updateVehicle = async (req, res, next) => {
  try {
    let vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      cleanUpFiles(req.files);
      return next(new ApiError(404, 'Vehicle not found'));
    }

    if (!canManageVehicle(req, vehicle)) {
      cleanUpFiles(req.files);
      return next(new ApiError(403, 'You are not authorized to update this vehicle'));
    }

    const allowedFields = [
      'title', 'description', 'category', 'brand', 'model',
      'year', 'fuelType', 'transmission', 'seats', 'pricePerDay',
      'isAvailable',
    ];
    const updateData = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (
      req.body.location ||
      req.body.address ||
      req.body.city ||
      req.body.state ||
      req.body.pincode ||
      req.body.zipCode
    ) {
      updateData.location = getLocationFromBody(req.body, vehicle.location);
    }

    if (req.body.features) {
      let parsedFeatures;
      if (typeof req.body.features === 'string') {
        try {
          parsedFeatures = JSON.parse(req.body.features);
        } catch {
          parsedFeatures = req.body.features.split(',').map((f) => f.trim()).filter(Boolean);
        }
      } else {
        parsedFeatures = req.body.features;
      }
      updateData.features = parsedFeatures;
    }

    if (req.files && req.files.length > 0) {
      if (req.body.replaceImages === 'true') {
        for (const img of vehicle.images) {
          if (img.publicId) {
            try {
              const p = path.join(__dirname, '..', 'uploads', img.publicId);
              if (fs.existsSync(p)) fs.unlinkSync(p);
            } catch (err) {
              console.error('Error deleting old image:', err.message);
            }
          }
        }
        updateData.images = [];
      } else {
        updateData.images = [...vehicle.images];
      }

      for (const file of req.files) {
        const ext = path.extname(file.path) || '.jpg';
        const newFileName = `vehicle_${Date.now()}_${Math.floor(Math.random() * 1000)}${ext}`;
        const newPath = path.join(__dirname, '..', 'uploads', newFileName);
        fs.copyFileSync(file.path, newPath);
        
        updateData.images.push({ url: `/uploads/${newFileName}`, publicId: newFileName });
      }
      cleanUpFiles(req.files);
    }

    if (req.body.imagesToDelete) {
      const idsToDelete = parseJsonField(req.body.imagesToDelete, []);
      if (Array.isArray(idsToDelete) && idsToDelete.length > 0) {
        const deleteSet = new Set(idsToDelete);
        for (const img of vehicle.images) {
          if (img.publicId && deleteSet.has(img.publicId)) {
            try {
              const p = path.join(__dirname, '..', 'uploads', img.publicId);
              if (fs.existsSync(p)) fs.unlinkSync(p);
            } catch (err) {
              console.error('Error deleting old image:', err.message);
            }
          }
        }
        updateData.images = (updateData.images || vehicle.images).filter(
          (img) => !deleteSet.has(img.publicId)
        );
      }
    }

    // Removed logic that sets status to pending on update
    // if (req.user.role === 'owner') {
    //   updateData.status = 'pending';
    // }

    vehicle = await Vehicle.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Vehicle updated successfully.',
      data: { vehicle },
    });
  } catch (error) {
    cleanUpFiles(req.files);
    next(error);
  }
};

/**
 * @desc    Delete vehicle
 * @route   DELETE /api/vehicles/:id
 * @access  Private (admin or owner)
 */
const deleteVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return next(new ApiError(404, 'Vehicle not found'));
    }

    if (!canManageVehicle(req, vehicle)) {
      return next(new ApiError(403, 'You are not authorized to delete this vehicle'));
    }

    for (const img of vehicle.images) {
      if (img.publicId) {
        try {
          const p = path.join(__dirname, '..', 'uploads', img.publicId);
          if (fs.existsSync(p)) fs.unlinkSync(p);
        } catch (err) {
          console.error('Error deleting image:', err.message);
        }
      }
    }

    await Booking.deleteMany({ vehicle: vehicle._id, status: 'pending' });
    await Review.deleteMany({ vehicle: vehicle._id });
    await Wishlist.updateMany({ vehicles: vehicle._id }, { $pull: { vehicles: vehicle._id } });

    await Vehicle.findByIdAndDelete(vehicle._id);

    res.status(200).json({
      success: true,
      message: 'Vehicle deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get vehicles owned by logged-in owner
 * @route   GET /api/vehicles/my/vehicles
 * @access  Private (owner)
 */
const getMyVehicles = async (req, res, next) => {
  try {
    const vehicles = await Vehicle.find({ owner: req.user._id }).sort('-createdAt');

    res.status(200).json({
      success: true,
      message: 'Your vehicles fetched successfully',
      data: { vehicles },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get pending vehicle listings
 * @route   GET /api/vehicles/pending/all
 * @access  Private (admin)
 */
const getPendingVehicles = async (req, res, next) => {
  try {
    const vehicles = await Vehicle.find({ status: 'pending' })
      .populate('owner', 'name email phone')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      message: 'Pending vehicles fetched successfully',
      data: { vehicles },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Approve or reject a vehicle listing
 * @route   PUT /api/vehicles/:id/approve
 * @access  Private (admin)
 */
const approveVehicle = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return next(new ApiError(400, 'Status must be approved or rejected'));
    }

    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { status, isAvailable: status === 'approved' },
      { new: true, runValidators: true }
    ).populate('owner', 'name email phone');

    if (!vehicle) {
      return next(new ApiError(404, 'Vehicle not found'));
    }

    const Notification = require('../models/Notification');
    const { sendEmail, vehicleApprovedEmail, favoriteOwnerEmail } = require('../services/emailService');
    const User = require('../models/User');

    if (status === 'approved') {
      // Notify owner
      await Notification.create({
        user: vehicle.owner._id,
        type: 'approval',
        title: 'Vehicle Approved',
        message: `Your vehicle "${vehicle.title}" has been approved and is now live!`,
        link: '/owner/vehicles'
      });
      if (vehicleApprovedEmail && vehicle.owner.email) {
        const { subject, html } = vehicleApprovedEmail(vehicle);
        sendEmail(vehicle.owner.email, subject, html).catch(err => console.error(err));
      }

      // Notify followers (Favorite Owners feature)
      // The vehicle.owner is populated, so its _id is the owner id
      const followers = await User.find({ following: vehicle.owner._id });
      for (const follower of followers) {
        await Notification.create({
          user: follower._id,
          type: 'system',
          title: 'New Vehicle Alert',
          message: `${vehicle.owner.name} added a new vehicle: "${vehicle.title}".`,
          link: `/vehicles/${vehicle._id}`
        });

        if (favoriteOwnerEmail && follower.email) {
          const { subject, html } = favoriteOwnerEmail(vehicle.owner.name, vehicle.title);
          sendEmail(follower.email, subject, html).catch(err => console.error(err));
        }
      }
    } else {
      // Notify owner of rejection
      await Notification.create({
        user: vehicle.owner._id,
        type: 'approval',
        title: 'Vehicle Rejected',
        message: `Your vehicle "${vehicle.title}" listing was rejected. Please contact support.`,
        link: '/owner/vehicles'
      });
    }

    res.status(200).json({
      success: true,
      message: `Vehicle ${status} successfully`,
      data: { vehicle },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createVehicle,
  getVehicles,
  getVehicle,
  updateVehicle,
  deleteVehicle,
  getMyVehicles,
  getPendingVehicles,
  approveVehicle,
};
