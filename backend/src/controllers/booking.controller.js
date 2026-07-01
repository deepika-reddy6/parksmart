"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }

var _Booking = require('../models/Booking');
var _bookingservice = require('../services/booking.service');

 const createBookingHandler = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const { vehicleId, slotId, startTime, endTime } = req.body;

    if (!vehicleId || !slotId || !startTime || !endTime) {
      res.status(400).json({ success: false, message: 'All booking fields are required' });
      return;
    }

    const booking = await _bookingservice.createBooking.call(void 0, {
      userId: req.user.id,
      vehicleId,
      slotId,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
    });

    res.status(201).json({ success: true, data: booking });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create booking';
    console.error('Create booking error:', error);
    res.status(400).json({ success: false, message });
  }
}; exports.createBookingHandler = createBookingHandler;

 const getBookings = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const bookings = await _Booking.Booking.find({ userId: req.user.id })
      .populate('vehicleId')
      .populate('slotId')
      .populate('lotId')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: bookings });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch bookings' });
  }
}; exports.getBookings = getBookings;

 const getBookingById = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const booking = await _Booking.Booking.findOne({
      _id: req.params.id,
      userId: req.user.id,
    })
      .populate('vehicleId')
      .populate('slotId')
      .populate('lotId');

    if (!booking) {
      res.status(404).json({ success: false, message: 'Booking not found' });
      return;
    }

    res.json({ success: true, data: booking });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch booking' });
  }
}; exports.getBookingById = getBookingById;

 const cancelBookingHandler = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const { reason } = req.body;
    const booking = await _bookingservice.cancelBooking.call(void 0, req.params.id, req.user.id, reason);

    res.json({ success: true, data: booking, message: 'Booking cancelled' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to cancel booking';
    console.error('Cancel booking error:', error);
    res.status(400).json({ success: false, message });
  }
}; exports.cancelBookingHandler = cancelBookingHandler;

 const checkinHandler = async (req, res) => {
  try {
    const { qrToken } = req.body;

    if (!qrToken) {
      res.status(400).json({ success: false, message: 'QR token required' });
      return;
    }

    const booking = await _bookingservice.checkin.call(void 0, qrToken, _optionalChain([req, 'access', _ => _.user, 'optionalAccess', _2 => _2.id]));

    res.json({ success: true, data: booking, message: 'Checked in successfully' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Check-in failed';
    console.error('Check-in error:', error);
    res.status(400).json({ success: false, message });
  }
}; exports.checkinHandler = checkinHandler;

 const checkoutHandler = async (req, res) => {
  try {
    const { qrToken } = req.body;

    if (!qrToken) {
      res.status(400).json({ success: false, message: 'QR token required' });
      return;
    }

    const booking = await _bookingservice.checkout.call(void 0, qrToken);

    res.json({ success: true, data: booking, message: 'Checked out successfully' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Check-out failed';
    console.error('Check-out error:', error);
    res.status(400).json({ success: false, message });
  }
}; exports.checkoutHandler = checkoutHandler;
