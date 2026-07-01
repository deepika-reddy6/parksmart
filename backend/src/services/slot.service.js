"use strict";Object.defineProperty(exports, "__esModule", {value: true});var _mongoose = require('mongoose');
var _ParkingSlot = require('../models/ParkingSlot');


 const getAvailableCount = async (lotId) => {
  return _ParkingSlot.ParkingSlot.countDocuments({
    lotId,
    status: 'AVAILABLE',
  });
}; exports.getAvailableCount = getAvailableCount;

 const getSlotsGroupedByFloor = async (lotId) => {
  const slots = await _ParkingSlot.ParkingSlot.find({ lotId }).sort({ floor: 1, slotNumber: 1 }).lean();

  const grouped = {};
  for (const slot of slots) {
    if (!grouped[slot.floor]) {
      grouped[slot.floor] = [];
    }
    grouped[slot.floor].push(slot);
  }

  return grouped;
}; exports.getSlotsGroupedByFloor = getSlotsGroupedByFloor;

 const updateSlotStatus = async (
  slotId,
  status,
  bookingId
) => {
  const update = { status };

  if (bookingId !== undefined) {
    update.currentBookingId = bookingId ? new _mongoose.Types.ObjectId(bookingId.toString()) : null;
  }

  return _ParkingSlot.ParkingSlot.findByIdAndUpdate(slotId, update, { new: true });
}; exports.updateSlotStatus = updateSlotStatus;

 const releaseSlot = async (slotId) => {
  await _ParkingSlot.ParkingSlot.findByIdAndUpdate(slotId, {
    status: 'AVAILABLE',
    currentBookingId: null,
  });
}; exports.releaseSlot = releaseSlot;

 const reserveSlot = async (
  slotId,
  bookingId
) => {
  await _ParkingSlot.ParkingSlot.findByIdAndUpdate(slotId, {
    status: 'RESERVED',
    currentBookingId: bookingId,
  });
}; exports.reserveSlot = reserveSlot;

 const occupySlot = async (slotId) => {
  await _ParkingSlot.ParkingSlot.findByIdAndUpdate(slotId, { status: 'OCCUPIED' });
}; exports.occupySlot = occupySlot;
