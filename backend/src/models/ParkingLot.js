"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _mongoose = require('mongoose'); var _mongoose2 = _interopRequireDefault(_mongoose);


const parkingLotSchema = new _mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true },
    },
    totalSlots: { type: Number, required: true, default: 0 },
    floors: { type: Number, required: true, default: 1 },
    pricePerHour: { type: Number, required: true },
    evSurcharge: { type: Number, default: 0 },
    operatingHours: {
      open: { type: String, required: true, default: '06:00' },
      close: { type: String, required: true, default: '23:00' },
    },
    amenities: [{ type: String }],
  },
  { timestamps: true }
);

parkingLotSchema.index({ location: '2dsphere' });

 const ParkingLot = _mongoose2.default.model('ParkingLot', parkingLotSchema); exports.ParkingLot = ParkingLot;
