"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _crypto = require('crypto'); var _crypto2 = _interopRequireDefault(_crypto);

var _Payment = require('../models/Payment');
var _Booking = require('../models/Booking');
var _razorpay = require('../config/razorpay');
var _bookingservice = require('./booking.service');














 const createPaymentOrder = async (input) => {
  const { bookingId, userId } = input;

  const booking = await _Booking.Booking.findOne({ _id: bookingId, userId });

  if (!booking) {
    throw new Error('Booking not found');
  }

  if (booking.status !== 'PENDING') {
    throw new Error('Booking is not pending payment');
  }

  let orderId;

  if (_razorpay.isRazorpayConfigured.call(void 0, )) {
    const order = await _razorpay.razorpay.orders.create({
      amount: Math.round(booking.totalAmount * 100),
      currency: 'INR',
      receipt: `booking_${bookingId}`,
      notes: { bookingId, userId },
    });
    orderId = order.id;
  } else {
    orderId = `order_mock_${Date.now()}`;
  }

  let payment = await _Payment.Payment.findOne({ bookingId });

  if (payment) {
    payment.razorpayOrderId = orderId;
    payment.amount = booking.totalAmount;
    payment.status = 'PENDING';
    await payment.save();
  } else {
    payment = await _Payment.Payment.create({
      bookingId,
      userId,
      amount: booking.totalAmount,
      currency: 'INR',
      status: 'PENDING',
      razorpayOrderId: orderId,
    });
  }

  return {
    orderId,
    amount: booking.totalAmount,
    currency: 'INR',
    paymentId: payment._id.toString(),
    bookingId: booking._id.toString(),
  };
}; exports.createPaymentOrder = createPaymentOrder;

 const verifyPayment = async (input) => {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature, bookingId, userId } = input;

  const booking = await _Booking.Booking.findOne({ _id: bookingId, userId });

  if (!booking) {
    throw new Error('Booking not found');
  }

  if (_razorpay.isRazorpayConfigured.call(void 0, )) {
    const body = `${razorpayOrderId}|${razorpayPaymentId}`;
    const expectedSignature = _crypto2.default
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpaySignature) {
      await _Payment.Payment.findOneAndUpdate(
        { bookingId },
        { status: 'FAILED', razorpayPaymentId, razorpaySignature }
      );
      throw new Error('Invalid payment signature');
    }
  }

  await _Payment.Payment.findOneAndUpdate(
    { bookingId },
    {
      status: 'SUCCESS',
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      method: 'razorpay',
    }
  );

  const updatedBooking = await _bookingservice.onPaymentSuccess.call(void 0, bookingId);

  return updatedBooking;
}; exports.verifyPayment = verifyPayment;

 const initiateRefund = async (bookingId, userId) => {
  const booking = await _Booking.Booking.findOne({ _id: bookingId, userId });

  if (!booking) {
    throw new Error('Booking not found');
  }

  const payment = await _Payment.Payment.findOne({ bookingId, status: 'SUCCESS' });

  if (!payment) {
    throw new Error('No successful payment found for this booking');
  }

  if (payment.status === 'REFUNDED') {
    throw new Error('Payment already refunded');
  }

  let refundId = `refund_mock_${Date.now()}`;

  if (_razorpay.isRazorpayConfigured.call(void 0, ) && payment.razorpayPaymentId) {
    const refund = await _razorpay.razorpay.payments.refund(payment.razorpayPaymentId, {
      amount: Math.round(payment.amount * 100),
    });
    refundId = refund.id;
  }

  payment.status = 'REFUNDED';
  payment.refundId = refundId;
  await payment.save();

  return payment;
}; exports.initiateRefund = initiateRefund;
