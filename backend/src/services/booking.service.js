"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; } async function _asyncOptionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = await fn(value); } else if (op === 'call' || op === 'optionalCall') { value = await fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }

var _Booking = require('../models/Booking');
var _Payment = require('../models/Payment');
var _ParkingLot = require('../models/ParkingLot');
var _ParkingSlot = require('../models/ParkingSlot');
var _User = require('../models/User');
var _Vehicle = require('../models/Vehicle');

var _socket = require('../config/socket');
var _qrservice = require('./qr.service');
var _notificationservice = require('./notification.service');
var _slotservice = require('./slot.service');
var _priceCalculator = require('../utils/priceCalculator');
var _jwt = require('../utils/jwt');
var _cronJobs = require('../utils/cronJobs');










 const createBooking = async (input) => {
  const { userId, vehicleId, slotId, startTime, endTime } = input;

  if (endTime <= startTime) {
    throw new Error('End time must be after start time');
  }

  const slot = await _ParkingSlot.ParkingSlot.findById(slotId);
  if (!slot) {
    throw new Error('Slot not found');
  }

  if (slot.status !== 'AVAILABLE') {
    throw new Error('Slot is not available');
  }

  const overlapping = await _Booking.Booking.findOne({
    slotId,
    status: { $in: ['CONFIRMED', 'ACTIVE', 'PENDING'] },
    startTime: { $lt: endTime },
    endTime: { $gt: startTime },
  });

  if (overlapping) {
    throw new Error('Slot has an overlapping booking for the selected time');
  }

  const lot = await _ParkingLot.ParkingLot.findById(slot.lotId);
  if (!lot) {
    throw new Error('Parking lot not found');
  }

  const vehicle = await _Vehicle.Vehicle.findOne({ _id: vehicleId, userId });
  if (!vehicle) {
    throw new Error('Vehicle not found');
  }

  const totalAmount = await _priceCalculator.calculateBookingPrice.call(void 0, {
    startTime,
    endTime,
    lot,
    vehicleId,
  });

  const booking = await _Booking.Booking.create({
    userId,
    vehicleId,
    slotId,
    lotId: slot.lotId,
    startTime,
    endTime,
    status: 'PENDING',
    totalAmount,
  });

  await _slotservice.reserveSlot.call(void 0, slotId, booking._id);

  const io = _socket.getIO.call(void 0, );
  io.to(`lot:${slot.lotId.toString()}`).emit('slot:update', {
    slotId: slot._id.toString(),
    status: 'RESERVED',
    floor: slot.floor,
    slotNumber: slot.slotNumber,
  });

  _cronJobs.schedulePendingBookingCancellation.call(void 0, booking._id.toString(), slotId);

  return booking;
}; exports.createBooking = createBooking;

 const onPaymentSuccess = async (bookingId) => {
  const booking = await _Booking.Booking.findById(bookingId)
    .populate('lotId')
    .populate('slotId');

  if (!booking) {
    throw new Error('Booking not found');
  }

  await _Payment.Payment.findOneAndUpdate(
    { bookingId },
    { status: 'SUCCESS' },
    { new: true }
  );

  booking.status = 'CONFIRMED';

  const { qrToken, qrCode } = await _qrservice.generateBookingQr.call(void 0, 
    booking._id.toString(),
    booking.userId.toString()
  );

  booking.qrToken = qrToken;
  booking.qrCode = qrCode;
  await booking.save();

  const user = await _User.User.findById(booking.userId);
  const lot = await _ParkingLot.ParkingLot.findById(booking.lotId);
  const slot = await _ParkingSlot.ParkingSlot.findById(booking.slotId);

  if (user && lot && slot) {
    await _notificationservice.sendBookingConfirmationEmail.call(void 0, user.email, {
      bookingId: booking._id.toString(),
      lotName: lot.name,
      slotNumber: slot.slotNumber,
      startTime: booking.startTime,
      endTime: booking.endTime,
      totalAmount: booking.totalAmount,
    });
  }

  return booking;
}; exports.onPaymentSuccess = onPaymentSuccess;

 const checkin = async (qrToken, userId) => {
  const decoded = _jwt.verifyQrToken.call(void 0, qrToken);
  const booking = await _Booking.Booking.findById(decoded.bookingId).populate('slotId');

  if (!booking) {
    throw new Error('Booking not found');
  }

  if (userId && booking.userId.toString() !== userId) {
    throw new Error('Unauthorized check-in');
  }

  if (booking.status !== 'CONFIRMED') {
    throw new Error('Booking must be confirmed to check in');
  }

  const now = new Date();
  const startTime = new Date(booking.startTime);
  const earliestCheckIn = new Date(startTime.getTime() - 15 * 60 * 1000);

  if (now < earliestCheckIn) {
    throw new Error('Check-in is only allowed within 15 minutes of start time');
  }

  if (now > booking.endTime) {
    throw new Error('Booking has expired');
  }

  booking.status = 'ACTIVE';
  booking.actualCheckIn = now;
  await booking.save();

  await _slotservice.occupySlot.call(void 0, booking.slotId);

  const slot = await _ParkingSlot.ParkingSlot.findById(booking.slotId);
  const io = _socket.getIO.call(void 0, );

  if (slot) {
    io.to(`lot:${booking.lotId.toString()}`).emit('slot:update', {
      slotId: slot._id.toString(),
      status: 'OCCUPIED',
      floor: slot.floor,
      slotNumber: slot.slotNumber,
    });
  }

  return booking;
}; exports.checkin = checkin;

 const checkout = async (qrToken) => {
  const decoded = _jwt.verifyQrToken.call(void 0, qrToken);
  const booking = await _Booking.Booking.findById(decoded.bookingId);

  if (!booking) {
    throw new Error('Booking not found');
  }

  if (booking.status !== 'ACTIVE') {
    throw new Error('Booking must be active to check out');
  }

  const now = new Date();
  const lot = await _ParkingLot.ParkingLot.findById(booking.lotId);

  if (lot) {
    const overtime = _priceCalculator.calculateOvertimeCharges.call(void 0, booking.endTime, now, lot.pricePerHour);
    if (overtime > 0) {
      booking.totalAmount += overtime;
    }
  }

  booking.status = 'COMPLETED';
  booking.actualCheckOut = now;
  await booking.save();

  await _slotservice.releaseSlot.call(void 0, booking.slotId);

  const slot = await _ParkingSlot.ParkingSlot.findById(booking.slotId);
  const io = _socket.getIO.call(void 0, );

  if (slot) {
    io.to(`lot:${booking.lotId.toString()}`).emit('slot:update', {
      slotId: slot._id.toString(),
      status: 'AVAILABLE',
      floor: slot.floor,
      slotNumber: slot.slotNumber,
    });
  }

  const available = await _slotservice.getAvailableCount.call(void 0, booking.lotId);
  const total = _optionalChain([lot, 'optionalAccess', _ => _.totalSlots]) || 0;

  io.to(`lot:${booking.lotId.toString()}`).emit('lot:availability', {
    lotId: booking.lotId.toString(),
    available,
    total,
  });

  return booking;
}; exports.checkout = checkout;

 const cancelBooking = async (
  bookingId,
  userId,
  reason
) => {
  const booking = await _Booking.Booking.findOne({ _id: bookingId, userId });

  if (!booking) {
    throw new Error('Booking not found');
  }

  if (!['PENDING', 'CONFIRMED'].includes(booking.status)) {
    throw new Error('Booking cannot be cancelled in current status');
  }

  booking.status = 'CANCELLED';
  booking.cancellationReason = reason || 'Cancelled by user';
  await booking.save();

  await _slotservice.releaseSlot.call(void 0, booking.slotId);

  const slot = await _ParkingSlot.ParkingSlot.findById(booking.slotId);
  const io = _socket.getIO.call(void 0, );

  if (slot) {
    io.to(`lot:${booking.lotId.toString()}`).emit('slot:update', {
      slotId: slot._id.toString(),
      status: 'AVAILABLE',
      floor: slot.floor,
      slotNumber: slot.slotNumber,
    });

    const available = await _slotservice.getAvailableCount.call(void 0, booking.lotId);
    io.to(`lot:${booking.lotId.toString()}`).emit('lot:availability', {
      lotId: booking.lotId.toString(),
      available,
      total: await _asyncOptionalChain([(await _ParkingLot.ParkingLot.findById(booking.lotId)), 'optionalAccess', async _2 => _2.totalSlots]) || 0,
    });
  }

  return booking;
}; exports.cancelBooking = cancelBooking;

 const cancelPendingBooking = async (bookingId, slotId) => {
  const booking = await _Booking.Booking.findById(bookingId);

  if (!booking || booking.status !== 'PENDING') {
    return;
  }

  booking.status = 'CANCELLED';
  booking.cancellationReason = 'Payment timeout - auto cancelled after 10 minutes';
  await booking.save();

  await _slotservice.releaseSlot.call(void 0, slotId);

  const slot = await _ParkingSlot.ParkingSlot.findById(slotId);
  if (slot) {
    const io = _socket.getIO.call(void 0, );
    io.to(`lot:${slot.lotId.toString()}`).emit('slot:update', {
      slotId: slot._id.toString(),
      status: 'AVAILABLE',
      floor: slot.floor,
      slotNumber: slot.slotNumber,
    });
  }
}; exports.cancelPendingBooking = cancelPendingBooking;
