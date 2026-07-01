"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }
var _Vehicle = require('../models/Vehicle');









 const calculateBookingPrice = async (input) => {
  const { startTime, endTime, lot, vehicleId } = input;

  const durationMs = endTime.getTime() - startTime.getTime();
  const hours = Math.ceil(durationMs / (1000 * 60 * 60));
  const basePrice = hours * lot.pricePerHour;

  const vehicle = await _Vehicle.Vehicle.findById(vehicleId);
  let surcharge = 0;

  if (_optionalChain([vehicle, 'optionalAccess', _ => _.type]) === 'EV') {
    surcharge = lot.evSurcharge * hours;
  }

  return basePrice + surcharge;
}; exports.calculateBookingPrice = calculateBookingPrice;

 const calculateOvertimeCharges = (
  endTime,
  actualCheckOut,
  pricePerHour
) => {
  if (actualCheckOut <= endTime) {
    return 0;
  }

  const overtimeMs = actualCheckOut.getTime() - endTime.getTime();
  const overtimeHours = Math.ceil(overtimeMs / (1000 * 60 * 60));
  return overtimeHours * pricePerHour;
}; exports.calculateOvertimeCharges = calculateOvertimeCharges;

 const calculateActualDurationHours = (checkIn, checkOut) => {
  const durationMs = checkOut.getTime() - checkIn.getTime();
  return Math.ceil(durationMs / (1000 * 60 * 60));
}; exports.calculateActualDurationHours = calculateActualDurationHours;
