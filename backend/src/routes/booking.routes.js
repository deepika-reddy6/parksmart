"use strict";Object.defineProperty(exports, "__esModule", {value: true});var _express = require('express');







var _bookingcontroller = require('../controllers/booking.controller');
var _authmiddleware = require('../middleware/auth.middleware');

const router = _express.Router.call(void 0, );

router.use(_authmiddleware.authenticate);

router.post('/', _bookingcontroller.createBookingHandler);
router.get('/', _bookingcontroller.getBookings);
router.get('/:id', _bookingcontroller.getBookingById);
router.patch('/:id/cancel', _bookingcontroller.cancelBookingHandler);
router.post('/checkin', _bookingcontroller.checkinHandler);
router.post('/checkout', _bookingcontroller.checkoutHandler);

exports. default = router;
