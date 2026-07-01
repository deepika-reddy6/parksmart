"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _jsonwebtoken = require('jsonwebtoken'); var _jsonwebtoken2 = _interopRequireDefault(_jsonwebtoken);


const ACCESS_SECRET = () => process.env.JWT_ACCESS_SECRET || 'access_secret';
const REFRESH_SECRET = () => process.env.JWT_REFRESH_SECRET || 'refresh_secret';
const QR_SECRET = () => process.env.QR_SECRET || 'qr_secret';

 const generateAccessToken = (payload) => {
  return _jsonwebtoken2.default.sign(payload, ACCESS_SECRET(), { expiresIn: '15m' });
}; exports.generateAccessToken = generateAccessToken;

 const generateRefreshToken = (payload) => {
  return _jsonwebtoken2.default.sign(payload, REFRESH_SECRET(), { expiresIn: '7d' });
}; exports.generateRefreshToken = generateRefreshToken;

 const verifyAccessToken = (token) => {
  return _jsonwebtoken2.default.verify(token, ACCESS_SECRET()) ;
}; exports.verifyAccessToken = verifyAccessToken;

 const verifyRefreshToken = (token) => {
  return _jsonwebtoken2.default.verify(token, REFRESH_SECRET()) ;
}; exports.verifyRefreshToken = verifyRefreshToken;

 const generateQrToken = (payload) => {
  return _jsonwebtoken2.default.sign(payload, QR_SECRET(), { expiresIn: '24h' });
}; exports.generateQrToken = generateQrToken;

 const verifyQrToken = (token) => {
  return _jsonwebtoken2.default.verify(token, QR_SECRET()) ;
}; exports.verifyQrToken = verifyQrToken;

 const generateTokens = (payload) => {
  return {
    accessToken: exports.generateAccessToken.call(void 0, payload),
    refreshToken: exports.generateRefreshToken.call(void 0, payload),
  };
}; exports.generateTokens = generateTokens;
