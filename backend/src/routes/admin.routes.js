"use strict";Object.defineProperty(exports, "__esModule", {value: true});var _express = require('express');





var _admincontroller = require('../controllers/admin.controller');
var _authmiddleware = require('../middleware/auth.middleware');
var _rolemiddleware = require('../middleware/role.middleware');

const router = _express.Router.call(void 0, );

router.use(_authmiddleware.authenticate, _rolemiddleware.requireAdmin);

router.get('/dashboard', _admincontroller.getDashboard);
router.post('/lots', _admincontroller.createLot);
router.get('/lots/:id/slots', _admincontroller.getAdminLotSlots);
router.patch('/slots/:id/status', _admincontroller.updateSlotStatusHandler);
router.get('/bookings', _admincontroller.getAllBookings);

exports. default = router;
