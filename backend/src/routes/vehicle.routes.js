"use strict";Object.defineProperty(exports, "__esModule", {value: true});var _express = require('express');





var _vehiclecontroller = require('../controllers/vehicle.controller');
var _authmiddleware = require('../middleware/auth.middleware');

const router = _express.Router.call(void 0, );

router.use(_authmiddleware.authenticate);

router.get('/', _vehiclecontroller.getVehicles);
router.post('/', _vehiclecontroller.addVehicle);
router.put('/:id', _vehiclecontroller.updateVehicle);
router.delete('/:id', _vehiclecontroller.deleteVehicle);

exports. default = router;
