"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _mongoose = require('mongoose'); var _mongoose2 = _interopRequireDefault(_mongoose);


const parkingSlotSchema = new _mongoose.Schema(
  {
    lotId: { type: _mongoose.Schema.Types.ObjectId, ref: 'ParkingLot', required: true },
    slotNumber: { type: String, required: true },
    floor: { type: Number, required: true },
    type: {
      type: String,
      enum: ['REGULAR', 'EV', 'HANDICAPPED', 'TWO_WHEELER'],
      default: 'REGULAR',
    },
    status: {
      type: String,
      enum: ['AVAILABLE', 'OCCUPIED', 'RESERVED', 'MAINTENANCE'],
      default: 'AVAILABLE',
    },
    currentBookingId: { type: _mongoose.Schema.Types.ObjectId, ref: 'Booking', default: null },
  },
  { timestamps: true }
);

parkingSlotSchema.index({ lotId: 1, floor: 1 });
parkingSlotSchema.index({ lotId: 1, status: 1 });
parkingSlotSchema.index({ lotId: 1, slotNumber: 1 }, { unique: true });

 const ParkingSlot = _mongoose2.default.model('ParkingSlot', parkingSlotSchema); exports.ParkingSlot = ParkingSlot;
