"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _express = require('express'); var _express2 = _interopRequireDefault(_express);
var _cors = require('cors'); var _cors2 = _interopRequireDefault(_cors);
var _helmet = require('helmet'); var _helmet2 = _interopRequireDefault(_helmet);
var _morgan = require('morgan'); var _morgan2 = _interopRequireDefault(_morgan);
var _expressratelimit = require('express-rate-limit'); var _expressratelimit2 = _interopRequireDefault(_expressratelimit);
var _authroutes = require('./routes/auth.routes'); var _authroutes2 = _interopRequireDefault(_authroutes);
var _vehicleroutes = require('./routes/vehicle.routes'); var _vehicleroutes2 = _interopRequireDefault(_vehicleroutes);
var _lotroutes = require('./routes/lot.routes'); var _lotroutes2 = _interopRequireDefault(_lotroutes);
var _bookingroutes = require('./routes/booking.routes'); var _bookingroutes2 = _interopRequireDefault(_bookingroutes);
var _paymentroutes = require('./routes/payment.routes'); var _paymentroutes2 = _interopRequireDefault(_paymentroutes);
var _adminroutes = require('./routes/admin.routes'); var _adminroutes2 = _interopRequireDefault(_adminroutes);
var _errorHandler = require('./middleware/errorHandler');

const app = _express2.default.call(void 0, );

app.use(_helmet2.default.call(void 0, ));
const clientUrls = (process.env.CLIENT_URL || 'http://localhost:5173,http://localhost:5174')
  .split(',')
  .map((url) => url.trim());

// Allow the configured client URLs and any localhost origin during development.
app.use(_cors2.default.call(void 0, {
  origin: (origin, callback) => {
    // allow non-browser requests like Postman (no origin)
    if (!origin) return callback(null, true);
    if (clientUrls.includes(origin) || origin.startsWith('http://localhost')) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));
app.use(_morgan2.default.call(void 0, 'dev'));
app.use(_express2.default.json({ limit: '10mb' }));
app.use(_express2.default.urlencoded({ extended: true }));

const limiter = _expressratelimit2.default.call(void 0, {
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { success: false, message: 'Too many requests, please try again later' },
});
app.use('/api', limiter);

app.get('/health', (_req, res) => {
  res.json({ success: true, message: 'ParkSmart API is running' });
});

app.use('/api/auth', _authroutes2.default);
app.use('/api/vehicles', _vehicleroutes2.default);
app.use('/api/lots', _lotroutes2.default);
app.use('/api/bookings', _bookingroutes2.default);
app.use('/api/payments', _paymentroutes2.default);
app.use('/api/admin', _adminroutes2.default);

app.use(_errorHandler.notFoundHandler);
app.use(_errorHandler.errorHandler);

exports. default = app;
