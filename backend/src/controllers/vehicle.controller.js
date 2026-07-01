"use strict";Object.defineProperty(exports, "__esModule", {value: true});

var _Vehicle = require('../models/Vehicle');
var _User = require('../models/User');

 const getVehicles = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const vehicles = await _Vehicle.Vehicle.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, data: vehicles });
  } catch (error) {
    console.error('Get vehicles error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch vehicles' });
  }
}; exports.getVehicles = getVehicles;

 const addVehicle = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const { licensePlate, type, nickname } = req.body;

    if (!licensePlate || !type) {
      res.status(400).json({ success: false, message: 'License plate and type are required' });
      return;
    }

    const existing = await _Vehicle.Vehicle.findOne({ licensePlate: licensePlate.toUpperCase() });
    if (existing) {
      res.status(409).json({ success: false, message: 'License plate already registered' });
      return;
    }

    const vehicle = await _Vehicle.Vehicle.create({
      userId: req.user.id,
      licensePlate: licensePlate.toUpperCase(),
      type,
      nickname,
    });

    await _User.User.findByIdAndUpdate(req.user.id, {
      $push: { vehicles: vehicle._id },
    });

    res.status(201).json({ success: true, data: vehicle });
  } catch (error) {
    console.error('Add vehicle error:', error);
    res.status(500).json({ success: false, message: 'Failed to add vehicle' });
  }
}; exports.addVehicle = addVehicle;

 const updateVehicle = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const { licensePlate, type, nickname } = req.body;

    const vehicle = await _Vehicle.Vehicle.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      {
        ...(licensePlate && { licensePlate: licensePlate.toUpperCase() }),
        ...(type && { type }),
        ...(nickname !== undefined && { nickname }),
      },
      { new: true, runValidators: true }
    );

    if (!vehicle) {
      res.status(404).json({ success: false, message: 'Vehicle not found' });
      return;
    }

    res.json({ success: true, data: vehicle });
  } catch (error) {
    console.error('Update vehicle error:', error);
    res.status(500).json({ success: false, message: 'Failed to update vehicle' });
  }
}; exports.updateVehicle = updateVehicle;

 const deleteVehicle = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const vehicle = await _Vehicle.Vehicle.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!vehicle) {
      res.status(404).json({ success: false, message: 'Vehicle not found' });
      return;
    }

    await _User.User.findByIdAndUpdate(req.user.id, {
      $pull: { vehicles: vehicle._id },
    });

    res.json({ success: true, message: 'Vehicle deleted' });
  } catch (error) {
    console.error('Delete vehicle error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete vehicle' });
  }
}; exports.deleteVehicle = deleteVehicle;
