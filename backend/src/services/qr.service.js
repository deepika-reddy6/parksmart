"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _qrcode = require('qrcode'); var _qrcode2 = _interopRequireDefault(_qrcode);
var _jwt = require('../utils/jwt');

 const generateBookingQr = async (
  bookingId,
  userId
) => {
  const qrToken = _jwt.generateQrToken.call(void 0, { bookingId, userId });
  const qrCode = await _qrcode2.default.toDataURL(qrToken, {
    width: 300,
    margin: 2,
    color: { dark: '#22c55e', light: '#ffffff' },
  });

  return { qrToken, qrCode };
}; exports.generateBookingQr = generateBookingQr;

 const generateQrDataUrl = async (data) => {
  return _qrcode2.default.toDataURL(data, {
    width: 300,
    margin: 2,
    color: { dark: '#22c55e', light: '#ffffff' },
  });
}; exports.generateQrDataUrl = generateQrDataUrl;
