const nodemailer = require('nodemailer');

let transporter = null;

// Initialize transporter if SMTP env vars exist
if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT, 10) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
} else {
  console.log('Email service not configured - SMTP env vars missing');
}

/**
 * Send an email using nodemailer
 * @param {string} to - Recipient email address
 * @param {string} subject - Email subject
 * @param {string} html - Email body in HTML
 */
const sendEmail = async (to, subject, html) => {
  if (!transporter) {
    console.log(`[Email Preview] To: ${to} | Subject: ${subject}`);
    console.log(`[Email Preview] Body: ${html.substring(0, 200)}...`);
    return;
  }

  const mailOptions = {
    from: `"DriveHub" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
  };

  await transporter.sendMail(mailOptions);
};

// ─── Shared email wrapper ───────────────────────────────────────
const wrapHtml = (body) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f7; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; }
    .header h1 { color: #ffffff; margin: 0; font-size: 28px; }
    .content { padding: 30px; color: #333333; line-height: 1.6; }
    .content h2 { color: #667eea; margin-top: 0; }
    .btn { display: inline-block; padding: 12px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 15px 0; }
    .info-box { background: #f8f9ff; border-left: 4px solid #667eea; padding: 15px; margin: 15px 0; border-radius: 0 4px 4px 0; }
    .footer { background: #f4f4f7; padding: 20px; text-align: center; color: #999999; font-size: 12px; }
    .highlight { color: #667eea; font-weight: bold; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🚗 DriveHub</h1>
    </div>
    <div class="content">
      ${body}
    </div>
    <div class="footer">
      <p>&copy; ${new Date().getFullYear()} DriveHub. All rights reserved.</p>
      <p>Smart Vehicle Rental Marketplace</p>
    </div>
  </div>
</body>
</html>`;

// ─── Template Functions ─────────────────────────────────────────

/**
 * Welcome email template
 * @param {string} name - User's name
 * @returns {{ subject: string, html: string }}
 */
const welcomeEmail = (name) => ({
  subject: 'Welcome to DriveHub! 🚗',
  html: wrapHtml(`
    <h2>Welcome, ${name}!</h2>
    <p>Thank you for joining DriveHub – the smart vehicle rental marketplace.</p>
    <p>You can now:</p>
    <div class="info-box">
      <ul style="margin: 0; padding-left: 20px;">
        <li>Browse and rent vehicles from trusted owners</li>
        <li>List your own vehicles for rental</li>
        <li>Manage bookings seamlessly</li>
        <li>Make secure payments online</li>
      </ul>
    </div>
    <p>Get started by exploring our vehicle listings!</p>
    <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}" class="btn">Explore Vehicles</a>
    <p>Happy driving! 🎉</p>
  `),
});

/**
 * Booking confirmation email template
 * @param {Object} booking - Booking document
 * @returns {{ subject: string, html: string }}
 */
const bookingConfirmationEmail = (booking) => ({
  subject: `Booking Confirmed – #${booking._id.toString().slice(-8).toUpperCase()}`,
  html: wrapHtml(`
    <h2>Booking Confirmed! ✅</h2>
    <p>Your booking has been confirmed successfully.</p>
    <div class="info-box">
      <p><strong>Booking ID:</strong> <span class="highlight">#${booking._id.toString().slice(-8).toUpperCase()}</span></p>
      <p><strong>Start Date:</strong> ${new Date(booking.startDate).toLocaleDateString('en-IN')}</p>
      <p><strong>End Date:</strong> ${new Date(booking.endDate).toLocaleDateString('en-IN')}</p>
      <p><strong>Total Days:</strong> ${booking.totalDays}</p>
      <p><strong>Total Amount:</strong> ₹${booking.totalAmount.toLocaleString('en-IN')}</p>
    </div>
    <p>Please ensure you pick up the vehicle on the scheduled start date.</p>
    <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/bookings" class="btn">View Booking</a>
  `),
});

/**
 * Payment receipt email template
 * @param {Object} payment - Payment document
 * @returns {{ subject: string, html: string }}
 */
const paymentReceiptEmail = (payment) => ({
  subject: `Payment Receipt – ₹${payment.amount.toLocaleString('en-IN')}`,
  html: wrapHtml(`
    <h2>Payment Received! 💰</h2>
    <p>Your payment has been processed successfully.</p>
    <div class="info-box">
      <p><strong>Payment ID:</strong> <span class="highlight">${payment.razorpayPaymentId || payment._id}</span></p>
      <p><strong>Amount:</strong> ₹${payment.amount.toLocaleString('en-IN')}</p>
      <p><strong>Currency:</strong> ${payment.currency}</p>
      <p><strong>Status:</strong> ${payment.status.toUpperCase()}</p>
      <p><strong>Date:</strong> ${new Date(payment.createdAt || Date.now()).toLocaleDateString('en-IN')}</p>
    </div>
    <p>This email serves as your payment receipt. Keep it for your records.</p>
    <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/bookings" class="btn">View Bookings</a>
  `),
});

/**
 * Booking status update email template
 * @param {Object} booking - Booking document
 * @param {string} status - New status
 * @returns {{ subject: string, html: string }}
 */
const bookingStatusEmail = (booking, status) => {
  const statusMessages = {
    confirmed: { emoji: '✅', text: 'Your booking has been confirmed by the vehicle owner.' },
    cancelled: { emoji: '❌', text: 'Your booking has been cancelled.' },
    completed: { emoji: '🎉', text: 'Your booking has been marked as completed.' },
    active: { emoji: '🚗', text: 'Your booking is now active. Enjoy your ride!' },
  };

  const info = statusMessages[status] || { emoji: 'ℹ️', text: `Your booking status has been updated to ${status}.` };

  return {
    subject: `Booking ${status.charAt(0).toUpperCase() + status.slice(1)} ${info.emoji} – #${booking._id.toString().slice(-8).toUpperCase()}`,
    html: wrapHtml(`
      <h2>Booking Update ${info.emoji}</h2>
      <p>${info.text}</p>
      <div class="info-box">
        <p><strong>Booking ID:</strong> <span class="highlight">#${booking._id.toString().slice(-8).toUpperCase()}</span></p>
        <p><strong>Status:</strong> <span class="highlight">${status.toUpperCase()}</span></p>
        <p><strong>Start Date:</strong> ${new Date(booking.startDate).toLocaleDateString('en-IN')}</p>
        <p><strong>End Date:</strong> ${new Date(booking.endDate).toLocaleDateString('en-IN')}</p>
        <p><strong>Total Amount:</strong> ₹${booking.totalAmount.toLocaleString('en-IN')}</p>
      </div>
      <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/bookings" class="btn">View Booking</a>
    `),
  };
};

/**
 * Password reset email template
 * @param {string} name - User's name
 * @param {string} newPassword - The new 6-digit temporary password
 * @returns {{ subject: string, html: string }}
 */
const passwordResetEmail = (name, newPassword) => ({
  subject: 'Your New Password – DriveHub',
  html: wrapHtml(`
    <h2>Password Reset</h2>
    <p>Hi ${name},</p>
    <p>We received a request to reset your password. Your new temporary 6-digit password is:</p>
    <div style="font-size: 32px; font-weight: bold; padding: 20px; margin: 20px 0; background: #f8f9ff; color: #667eea; text-align: center; letter-spacing: 8px; border-radius: 8px; border: 2px dashed #667eea;">
      ${newPassword}
    </div>
    <div class="info-box">
      <p>Please login with this temporary password and change it immediately from your profile settings.</p>
      <p>If you didn't request a password reset, please contact support immediately.</p>
    </div>
    <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/login" class="btn">Login Now</a>
  `),
});

/**
 * Payment received email for owner
 */
const paymentReceivedEmail = (payment, booking) => ({
  subject: `Payment Received – ₹${payment.amount.toLocaleString('en-IN')}`,
  html: wrapHtml(`
    <h2>Payment Received! 💰</h2>
    <p>You have received a payment for your vehicle "${booking.vehicle.title}".</p>
    <div class="info-box">
      <p><strong>Amount:</strong> ₹${payment.amount.toLocaleString('en-IN')}</p>
      <p><strong>Status:</strong> ${payment.status.toUpperCase()}</p>
      <p><strong>Booking ID:</strong> #${booking._id.toString().slice(-8).toUpperCase()}</p>
    </div>
    <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/owner/bookings" class="btn">View Bookings</a>
  `),
});

/**
 * Vehicle approved email for owner
 */
const vehicleApprovedEmail = (vehicle) => ({
  subject: `Vehicle Approved! – ${vehicle.title}`,
  html: wrapHtml(`
    <h2>Your Vehicle is Live! 🚗</h2>
    <p>Good news! Your vehicle listing for "<strong>${vehicle.title}</strong>" has been approved and is now visible to customers.</p>
    <div class="info-box">
      <p>Make sure your availability calendar is up to date.</p>
    </div>
    <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/owner/vehicles" class="btn">Manage Vehicles</a>
  `),
});

/**
 * Booking reminder email
 */
const bookingReminderEmail = (booking) => ({
  subject: `Reminder: Upcoming Booking Tomorrow!`,
  html: wrapHtml(`
    <h2>Get Ready for Your Ride! 🚗</h2>
    <p>Hi ${booking.customer.name},</p>
    <p>This is a quick reminder that your booking for "<strong>${booking.vehicle.title}</strong>" starts tomorrow.</p>
    <div class="info-box">
      <p><strong>Start Date:</strong> ${new Date(booking.startDate).toLocaleDateString('en-IN')}</p>
      <p><strong>End Date:</strong> ${new Date(booking.endDate).toLocaleDateString('en-IN')}</p>
    </div>
    <p>Please reach out to the owner if you have any questions regarding pick-up.</p>
    <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/customer/my-bookings" class="btn">View Details</a>
  `),
});

/**
 * Favorite owner notification email
 */
const favoriteOwnerEmail = (ownerName, vehicleTitle) => ({
  subject: `${ownerName} added a new vehicle!`,
  html: wrapHtml(`
    <h2>New Vehicle Alert! 🌟</h2>
    <p>One of your favorite owners, <strong>${ownerName}</strong>, just listed a new vehicle: "<strong>${vehicleTitle}</strong>".</p>
    <p>Check it out before it gets booked!</p>
    <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/vehicles" class="btn">View Vehicles</a>
  `),
});

/**
 * Contact Message email template

 * @param {string} name - Sender's name
 * @param {string} email - Sender's email
 * @param {string} subject - Message subject
 * @param {string} message - Message body
 * @returns {{ subject: string, html: string }}
 */
const contactMessageEmail = (name, email, subject, message) => ({
  subject: `New Contact Message: ${subject}`,
  html: wrapHtml(`
    <h2>New Contact Message</h2>
    <p>You have received a new contact message from <strong>${name}</strong> (${email}).</p>
    <div class="info-box">
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-wrap;">${message}</p>
    </div>
    <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/admin" class="btn">Go to Dashboard</a>
  `),
});

module.exports = {
  sendEmail,
  welcomeEmail,
  bookingConfirmationEmail,
  paymentReceiptEmail,
  paymentReceivedEmail,
  bookingStatusEmail,
  passwordResetEmail,
  contactMessageEmail,
  vehicleApprovedEmail,
  bookingReminderEmail,
  favoriteOwnerEmail,
  // Alias used by authController.js
  passwordReset: passwordResetEmail,
};
