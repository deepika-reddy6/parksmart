"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _mongoose = require('mongoose'); var _mongoose2 = _interopRequireDefault(_mongoose);


const bookingSchema = new _mongoose.Schema(
  {
    userId: { type: _mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    vehicleId: { type: _mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
    slotId: { type: _mongoose.Schema.Types.ObjectId, ref: 'ParkingSlot', required: true },
    lotId: { type: _mongoose.Schema.Types.ObjectId, ref: 'ParkingLot', required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    actualCheckIn: { type: Date },
    actualCheckOut: { type: Date },
    status: {
      type: String,
      enum: ['PENDING', 'CONFIRMED', 'ACTIVE', 'COMPLETED', 'CANCELLED'],
      default: 'PENDING',
    },
    totalAmount: { type: Number, required: true },
    qrCode: { type: String },
    qrToken: { type: String },
    cancellationReason: { type: String },
  },
  { timestamps: true }
);

bookingSchema.index({ userId: 1, status: 1 });
bookingSchema.index({ slotId: 1, startTime: 1, endTime: 1 });
bookingSchema.index({ lotId: 1, status: 1 });
bookingSchema.index({ status: 1, endTime: 1 });

 const Booking = _mongoose2.default.model('Booking', bookingSchema); exports.Booking = Booking;
