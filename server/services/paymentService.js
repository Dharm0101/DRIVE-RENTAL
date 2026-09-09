const crypto = require('crypto');

/**
 * Create a new Mock payment order
 * @param {number} amount - Amount in rupees
 * @param {string} [currency='INR'] - Currency code
 * @returns {Promise<Object>} Mock order object
 */
const createOrder = async (amount, currency = 'INR') => {
  // Simulate network delay for premium feel
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    id: `order_mock_${Math.random().toString(36).substring(2, 11)}`,
    amount: Math.round(amount * 100), // Convert to paise
    currency,
    receipt: `receipt_${Date.now()}`,
  };
};

/**
 * Verify payment signature (mock verification)
 * @param {string} razorpayOrderId - Mock order ID
 * @param {string} razorpayPaymentId - Mock payment ID
 * @param {string} razorpaySignature - Mock signature to verify
 * @returns {boolean} Always returns true for simulation
 */
const verifySignature = (razorpayOrderId, razorpayPaymentId, razorpaySignature) => {
  // Simple check to verify mock values exist
  return !!(razorpayOrderId && razorpayPaymentId && razorpaySignature);
};

module.exports = {
  createOrder,
  verifySignature,
};
