const jwt = require('jsonwebtoken');

/**
 * Generate JWT token
 * @param {string} id - User ID to encode in the token
 * @returns {string} Signed JWT token
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

/**
 * Calculate total rental days between two dates
 * @param {Date|string} startDate - Rental start date
 * @param {Date|string} endDate - Rental end date
 * @returns {number} Number of rental days (minimum 1)
 */
const calcTotalDays = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays < 1 ? 1 : diffDays;
};

/**
 * Format amount as Indian Rupees
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

module.exports = {
  generateToken,
  calcTotalDays,
  formatCurrency,
};
