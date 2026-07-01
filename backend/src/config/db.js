"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _mongoose = require('mongoose'); var _mongoose2 = _interopRequireDefault(_mongoose);

 const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/parksmart';

  try {
    await _mongoose2.default.connect(uri);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}; exports.connectDB = connectDB;
