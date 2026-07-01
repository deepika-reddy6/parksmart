"use strict";Object.defineProperty(exports, "__esModule", {value: true});

var _ParkingLot = require('../models/ParkingLot');
var _ParkingSlot = require('../models/ParkingSlot');
var _slotservice = require('../services/slot.service');

 const getAllLots = async (_req, res) => {
  try {
    const lots = await _ParkingLot.ParkingLot.find().lean();

    const lotsWithAvailability = await Promise.all(
      lots.map(async (lot) => {
        const availableCount = await _slotservice.getAvailableCount.call(void 0, lot._id);
        return { ...lot, availableCount };
      })
    );

    res.json({ success: true, data: lotsWithAvailability });
  } catch (error) {
    console.error('Get lots error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch parking lots' });
  }
}; exports.getAllLots = getAllLots;

 const getNearbyLots = async (req, res) => {
  try {
    const lat = parseFloat(req.query.lat );
    const lng = parseFloat(req.query.lng );
    const radius = parseFloat(req.query.radius ) || 5000;

    if (isNaN(lat) || isNaN(lng)) {
      res.status(400).json({ success: false, message: 'Valid lat and lng required' });
      return;
    }

    const lots = await _ParkingLot.ParkingLot.find({
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [lng, lat] },
          $maxDistance: radius,
        },
      },
    }).lean();

    const lotsWithAvailability = await Promise.all(
      lots.map(async (lot) => {
        const availableCount = await _slotservice.getAvailableCount.call(void 0, lot._id);
        return { ...lot, availableCount };
      })
    );

    res.json({ success: true, data: lotsWithAvailability });
  } catch (error) {
    console.error('Get nearby lots error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch nearby lots' });
  }
}; exports.getNearbyLots = getNearbyLots;

 const getLotById = async (req, res) => {
  try {
    const lot = await _ParkingLot.ParkingLot.findById(req.params.id).lean();

    if (!lot) {
      res.status(404).json({ success: false, message: 'Parking lot not found' });
      return;
    }

    const availableCount = await _slotservice.getAvailableCount.call(void 0, lot._id);

    res.json({ success: true, data: { ...lot, availableCount } });
  } catch (error) {
    console.error('Get lot error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch parking lot' });
  }
}; exports.getLotById = getLotById;

 const getLotSlots = async (req, res) => {
  try {
    const lot = await _ParkingLot.ParkingLot.findById(req.params.id);

    if (!lot) {
      res.status(404).json({ success: false, message: 'Parking lot not found' });
      return;
    }

    const grouped = await _slotservice.getSlotsGroupedByFloor.call(void 0, lot._id);
    const floors = Object.keys(grouped).map(Number).sort((a, b) => a - b);

    res.json({
      success: true,
      data: {
        lotId: lot._id,
        floors,
        slotsByFloor: grouped,
        totalSlots: lot.totalSlots,
      },
    });
  } catch (error) {
    console.error('Get lot slots error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch slots' });
  }
}; exports.getLotSlots = getLotSlots;

 const getSlotById = async (req, res) => {
  try {
    const slot = await _ParkingSlot.ParkingSlot.findById(req.params.slotId).populate('lotId');

    if (!slot) {
      res.status(404).json({ success: false, message: 'Slot not found' });
      return;
    }

    res.json({ success: true, data: slot });
  } catch (error) {
    console.error('Get slot error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch slot' });
  }
}; exports.getSlotById = getSlotById;
