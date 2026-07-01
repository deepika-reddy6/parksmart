"use strict";Object.defineProperty(exports, "__esModule", {value: true});var _express = require('express');




var _paymentcontroller = require('../controllers/payment.controller');
var _authmiddleware = require('../middleware/auth.middleware');

const router = _express.Router.call(void 0, );

router.use(_authmiddleware.authenticate);

router.post('/create-order', _paymentcontroller.createOrder);
router.post('/verify', _paymentcontroller.verifyPaymentHandler);
router.post('/refund/:bookingId', _paymentcontroller.refundPayment);

exports. default = router;
