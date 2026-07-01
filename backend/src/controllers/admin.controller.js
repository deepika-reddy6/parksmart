"use strict";Object.defineProperty(exports, "__esModule", {value: true});

var _Booking = require('../models/Booking');
var _Payment = require('../models/Payment');
var _ParkingSlot = require('../models/ParkingSlot');
var _ParkingLot = require('../models/ParkingLot');
var _slotservice = require('../services/slot.service');

const slotTypes = ['REGULAR', 'EV', 'HANDICAPPED', 'TWO_WHEELER'];

 const getDashboard = async (_req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [payments, todayBookings, totalSlots, occupiedSlots] = await Promise.all([
      _Payment.Payment.find({ status: 'SUCCESS' }),
      _Booking.Booking.countDocuments({
        createdAt: { $gte: today, $lt: tomorrow },
      }),
      _ParkingSlot.ParkingSlot.countDocuments(),
      _ParkingSlot.ParkingSlot.countDocuments({ status: { $in: ['OCCUPIED', 'RESERVED'] } }),
    ]);

    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
    const occupancyRate = totalSlots > 0 ? (occupiedSlots / totalSlots) * 100 : 0;

    res.json({
      success: true,
      data: {
        totalRevenue,
        occupancyRate: Math.round(occupancyRate * 100) / 100,
        todayBookings,
        totalSlots,
        occupiedSlots,
      },
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch dashboard data' });
  }
}; exports.getDashboard = getDashboard;

 const createLot = async (req, res) => {
  try {
    const {
      name,
      address,
      latitude,
      longitude,
      floors,
      pricePerHour,
      evSurcharge,
      operatingHours,
      amenities,
    } = req.body;

    const parsedLatitude = parseFloat(latitude);
    const parsedLongitude = parseFloat(longitude);
    const parsedFloors = parseInt(floors, 10);
    const parsedPrice = parseFloat(pricePerHour);
    const parsedSurcharge = parseFloat(evSurcharge) || 0;

    if (
      !name ||
      !address ||
      Number.isNaN(parsedLatitude) ||
      Number.isNaN(parsedLongitude) ||
      Number.isNaN(parsedFloors) ||
      Number.isNaN(parsedPrice) ||
      !operatingHours?.open ||
      !operatingHours?.close
    ) {
      res.status(400).json({ success: false, message: 'Please provide valid lot data' });
      return;
    }

    const lot = await _ParkingLot.ParkingLot.create({
      name,
      address,
      location: {
        type: 'Point',
        coordinates: [parsedLongitude, parsedLatitude],
      },
      floors: parsedFloors,
      totalSlots: parsedFloors * 10,
      pricePerHour: parsedPrice,
      evSurcharge: parsedSurcharge,
      operatingHours: {
        open: operatingHours.open,
        close: operatingHours.close,
      },
      amenities: Array.isArray(amenities)
        ? amenities.map((a) => a.trim()).filter(Boolean)
        : String(amenities || '')
            .split(',')
            .map((a) => a.trim())
            .filter(Boolean),
    });

    const slots = [];
    for (let floor = 1; floor <= parsedFloors; floor++) {
      for (let i = 1; i <= 10; i++) {
        const slotType = slotTypes[(i + floor) % slotTypes.length];
        slots.push({
          lotId: lot._id,
          slotNumber: `F${floor}-S${String(i).padStart(2, '0')}`,
          floor,
          type: slotType,
          status: 'AVAILABLE',
        });
      }
    }

    await _ParkingSlot.ParkingSlot.insertMany(slots);

    res.status(201).json({
      success: true,
      data: { ...lot.toObject(), availableCount: slots.length },
    });
  } catch (error) {
    console.error('Create lot error:', error);
    res.status(500).json({ success: false, message: 'Failed to create parking lot' });
  }
}; exports.createLot = createLot;

 const getAdminLotSlots = async (req, res) => {
  try {
    const lot = await _ParkingLot.ParkingLot.findById(req.params.id);

    if (!lot) {
      res.status(404).json({ success: false, message: 'Parking lot not found' });
      return;
    }

    const grouped = await _slotservice.getSlotsGroupedByFloor.call(void 0, lot._id);

    res.json({
      success: true,
      data: {
        lot,
        slotsByFloor: grouped,
      },
    });
  } catch (error) {
    console.error('Admin get slots error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch slots' });
  }
}; exports.getAdminLotSlots = getAdminLotSlots;

 const updateSlotStatusHandler = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status || !['AVAILABLE', 'OCCUPIED', 'RESERVED', 'MAINTENANCE'].includes(status)) {
      res.status(400).json({ success: false, message: 'Valid status required' });
      return;
    }

    const slot = await _slotservice.updateSlotStatus.call(void 0, 
      req.params.id,
      status ,
      status === 'AVAILABLE' ? null : undefined
    );

    if (!slot) {
      res.status(404).json({ success: false, message: 'Slot not found' });
      return;
    }

    res.json({ success: true, data: slot });
  } catch (error) {
    console.error('Update slot status error:', error);
    res.status(500).json({ success: false, message: 'Failed to update slot status' });
  }
}; exports.updateSlotStatusHandler = updateSlotStatusHandler;

 const getAllBookings = async (req, res) => {
  try {
    const page = parseInt(req.query.page ) || 1;
    const limit = parseInt(req.query.limit ) || 10;
    const status = req.query.status ;
    const skip = (page - 1) * limit;

    const filter = {};
    if (status) {
      filter.status = status;
    }

    const [bookings, total] = await Promise.all([
      _Booking.Booking.find(filter)
        .populate('userId', 'name email phone')
        .populate('vehicleId')
        .populate('slotId')
        .populate('lotId')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      _Booking.Booking.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: bookings,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch bookings' });
  }
}; exports.getAllBookings = getAllBookings;
