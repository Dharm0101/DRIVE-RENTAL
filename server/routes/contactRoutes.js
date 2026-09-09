const express = require('express');
const router = express.Router();
const { submitContactMessage } = require('../controllers/contactController');

// The route might be used by logged-in users or guests.
// If the auth middleware is required, we can import it.
// But to allow 'req.user' if logged in, and ignore if not, we can use a custom optional auth middleware
// Or we just let everyone POST, and inside the controller we check if req.headers.authorization has a token.

// We will use a custom middleware to optionally attach user
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const optionalAuth = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id);
    } catch (error) {
      // Ignore invalid token for optional auth
    }
  }
  next();
};

router.post('/', optionalAuth, submitContactMessage);

module.exports = router;
