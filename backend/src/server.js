"use strict"; function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _dotenv = require('dotenv'); var _dotenv2 = _interopRequireDefault(_dotenv);
_dotenv2.default.config();

var _http = require('http'); var _http2 = _interopRequireDefault(_http);
var _app = require('./app'); var _app2 = _interopRequireDefault(_app);
var _db = require('./config/db');
var _socket = require('./config/socket');
var _cronJobs = require('./utils/cronJobs');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await _db.connectDB.call(void 0, );

  const httpServer = _http2.default.createServer(_app2.default);
  _socket.initSocket.call(void 0, httpServer);
  _cronJobs.initCronJobs.call(void 0, );

  httpServer.on('error', (error) => {
    if ((error ).code === 'EADDRINUSE') {
      console.error(
        `Port ${PORT} is already in use. Stop the existing backend process or set a different PORT.`
      );
      process.exit(1);
    }
    throw error;
  });

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`ParkSmart server running on port ${PORT}`);
  });

  const shutdown = async () => {
    console.log('Shutting down server...');
    httpServer.close(() => process.exit(0));
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
};

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
