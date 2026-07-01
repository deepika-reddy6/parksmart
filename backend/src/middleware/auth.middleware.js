"use strict";Object.defineProperty(exports, "__esModule", {value: true});

var _jwt = require('../utils/jwt');
var _User = require('../models/User');

 const authenticate = async (
  req,
  res,
  next
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ success: false, message: 'Access token required' });
      return;
    }

    const token = authHeader.split(' ')[1];
    const decoded = _jwt.verifyAccessToken.call(void 0, token);

    const user = await _User.User.findById(decoded.id).select('-passwordHash -refreshToken');
    if (!user) {
      res.status(401).json({ success: false, message: 'User not found' });
      return;
    }

    req.user = {
      id: user._id.toString(),
      role: user.role,
      email: user.email,
    };

    next();
  } catch (e) {
    res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
}; exports.authenticate = authenticate;

 const optionalAuth = async (
  req,
  res,
  next
) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = _jwt.verifyAccessToken.call(void 0, token);
      req.user = {
        id: decoded.id,
        role: decoded.role,
        email: decoded.email,
      };
    }

    next();
  } catch (e2) {
    next();
  }
}; exports.optionalAuth = optionalAuth;
