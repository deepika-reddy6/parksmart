"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }





var _paymentservice = require('../services/payment.service');

 const createOrder = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const { bookingId } = req.body;
    console.log('Create order request:', { user: _optionalChain([req, 'access', _ => _.user, 'optionalAccess', _2 => _2.id]), bookingId });

    if (!bookingId) {
      res.status(400).json({ success: false, message: 'Booking ID required' });
      return;
    }

    const order = await _paymentservice.createPaymentOrder.call(void 0, {
      bookingId,
      userId: req.user.id,
    });

    res.json({ success: true, data: order });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create order';
    console.error('Create order error:', message, error);
    if (message === 'Booking not found') {
      res.status(404).json({ success: false, message });
      return;
    }
    res.status(400).json({ success: false, message });
  }
}; exports.createOrder = createOrder;

 const verifyPaymentHandler = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, bookingId } = req.body;

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !bookingId) {
      res.status(400).json({ success: false, message: 'All payment fields required' });
      return;
    }

    const booking = await _paymentservice.verifyPayment.call(void 0, {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      bookingId,
      userId: req.user.id,
    });

    res.json({ success: true, data: booking, message: 'Payment verified successfully' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Payment verification failed';
    console.error('Verify payment error:', error);
    res.status(400).json({ success: false, message });
  }
}; exports.verifyPaymentHandler = verifyPaymentHandler;

 const refundPayment = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const payment = await _paymentservice.initiateRefund.call(void 0, req.params.bookingId, req.user.id);

    res.json({ success: true, data: payment, message: 'Refund initiated' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Refund failed';
    console.error('Refund error:', error);
    res.status(400).json({ success: false, message });
  }
}; exports.refundPayment = refundPayment;
