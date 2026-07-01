"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _nodecron = require('node-cron'); var _nodecron2 = _interopRequireDefault(_nodecron);
var _Booking = require('../models/Booking');
var _User = require('../models/User');
var _socket = require('../config/socket');
var _notificationservice = require('../services/notification.service');
var _bookingservice = require('../services/booking.service');

const pendingTimeouts = new Map();

 const schedulePendingBookingCancellation = (
  bookingId,
  slotId
) => {
  const existing = pendingTimeouts.get(bookingId);
  if (existing) {
    clearTimeout(existing);
  }

  const timeout = setTimeout(async () => {
    try {
      await _bookingservice.cancelPendingBooking.call(void 0, bookingId, slotId);
      console.log(`Auto-cancelled pending booking ${bookingId}`);
    } catch (error) {
      console.error(`Failed to auto-cancel booking ${bookingId}:`, error);
    } finally {
      pendingTimeouts.delete(bookingId);
    }
  }, 10 * 60 * 1000);

  pendingTimeouts.set(bookingId, timeout);
}; exports.schedulePendingBookingCancellation = schedulePendingBookingCancellation;

 const initCronJobs = () => {
  _nodecron2.default.schedule('* * * * *', async () => {
    try {
      const now = new Date();
      const reminderTime = new Date(now.getTime() + 15 * 60 * 1000);

      const upcomingBookings = await _Booking.Booking.find({
        status: { $in: ['CONFIRMED', 'ACTIVE'] },
        endTime: {
          $gte: now,
          $lte: reminderTime,
        },
      }).populate('userId');

      const io = _socket.getIO.call(void 0, );

      for (const booking of upcomingBookings) {
        const message = `Your parking session at booking ${booking._id} ends in 15 minutes. Please prepare to checkout.`;

        io.to(`user:${booking.userId.toString()}`).emit('booking:reminder', {
          bookingId: booking._id.toString(),
          message,
        });

        const user = await _User.User.findById(booking.userId);
        if (user) {
          await _notificationservice.sendBookingReminderEmail.call(void 0, user.email, message);
        }
      }
    } catch (error) {
      console.error('Reminder cron job error:', error);
    }
  });

  _nodecron2.default.schedule('0 * * * *', async () => {
    try {
      const expiredPending = await _Booking.Booking.find({
        status: 'PENDING',
        createdAt: { $lt: new Date(Date.now() - 10 * 60 * 1000) },
      });

      for (const booking of expiredPending) {
        await _bookingservice.cancelPendingBooking.call(void 0, booking._id.toString(), booking.slotId.toString());
      }
    } catch (error) {
      console.error('Expired pending cleanup error:', error);
    }
  });

  console.log('Cron jobs initialized');
}; exports.initCronJobs = initCronJobs;
