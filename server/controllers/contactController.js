const ContactMessage = require('../models/ContactMessage');
const User = require('../models/User');
const Booking = require('../models/Booking');
const Notification = require('../models/Notification');
const { sendEmail, contactMessageEmail } = require('../services/emailService');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

exports.submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return next(new ApiError(400, 'Please provide name, email, subject, and message'));
    }

    const recipients = new Set();
    const recipientUsers = [];

    // 1. Always notify admins
    const admins = await User.find({ role: 'admin' });
    admins.forEach(admin => {
      recipients.add(admin._id.toString());
      recipientUsers.push(admin);
    });

    // 2. If user is logged in, find owners they've rented from
    if (req.user) {
      const bookings = await Booking.find({ customer: req.user._id }).populate('vehicle');
      const ownerIds = bookings.map(b => b.vehicle && b.vehicle.owner).filter(id => id);
      
      const uniqueOwnerIds = [...new Set(ownerIds.map(id => id.toString()))];
      
      if (uniqueOwnerIds.length > 0) {
        const owners = await User.find({ _id: { $in: uniqueOwnerIds } });
        owners.forEach(owner => {
          if (!recipients.has(owner._id.toString())) {
            recipients.add(owner._id.toString());
            recipientUsers.push(owner);
          }
        });
      }
    }

    // Save message to DB
    const contactMessage = await ContactMessage.create({
      sender: req.user ? req.user._id : null,
      name,
      email,
      subject,
      message,
      recipients: Array.from(recipients),
    });

    // Send Notifications and Emails
    const notificationsToCreate = [];
    for (const user of recipientUsers) {
      // 1. Create Notification
      notificationsToCreate.push({
        user: user._id,
        type: 'system',
        title: 'New Contact Request',
        message: `New message from ${name}: ${subject}`,
        link: '/admin', // or specific link if needed
      });

      // 2. Send Email
      if (contactMessageEmail) {
        const emailContent = contactMessageEmail(name, email, subject, message);
        await sendEmail(user.email, emailContent.subject, emailContent.html).catch(err => {
          console.error('Error sending contact email to', user.email, err);
        });
      }
    }

    if (notificationsToCreate.length > 0) {
      await Notification.insertMany(notificationsToCreate);
    }

    res.status(201).json(new ApiResponse(201, { contactMessage }, 'Message sent successfully'));
  } catch (error) {
    next(error);
  }
};
