"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _razorpay = require('razorpay'); var _razorpay2 = _interopRequireDefault(_razorpay);

const keyId = process.env.RAZORPAY_KEY_ID || '';
const keySecret = process.env.RAZORPAY_KEY_SECRET || '';

 const razorpay = new (0, _razorpay2.default)({
  key_id: keyId,
  key_secret: keySecret,
}); exports.razorpay = razorpay;

 const isRazorpayConfigured = () => {
  return Boolean(keyId && keySecret && !keyId.includes('your_'));
}; exports.isRazorpayConfigured = isRazorpayConfigured;
