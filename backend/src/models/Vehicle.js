"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _mongoose = require('mongoose'); var _mongoose2 = _interopRequireDefault(_mongoose);


const vehicleSchema = new _mongoose.Schema(
  {
    userId: { type: _mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    licensePlate: { type: String, required: true, unique: true, uppercase: true, trim: true },
    type: {
      type: String,
      enum: ['TWO_WHEELER', 'FOUR_WHEELER', 'EV'],
      required: true,
    },
    nickname: { type: String, trim: true },
  },
  { timestamps: true }
);

vehicleSchema.index({ userId: 1 });

 const Vehicle = _mongoose2.default.model('Vehicle', vehicleSchema); exports.Vehicle = Vehicle;
