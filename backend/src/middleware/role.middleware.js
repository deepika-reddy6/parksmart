"use strict";Object.defineProperty(exports, "__esModule", {value: true});


 const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({ success: false, message: 'Insufficient permissions' });
      return;
    }

    next();
  };
}; exports.requireRole = requireRole;

 const requireAdmin = exports.requireRole.call(void 0, 'admin'); exports.requireAdmin = requireAdmin;
