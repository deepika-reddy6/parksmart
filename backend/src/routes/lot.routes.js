"use strict";Object.defineProperty(exports, "__esModule", {value: true});var _express = require('express');






var _lotcontroller = require('../controllers/lot.controller');

const router = _express.Router.call(void 0, );

router.get('/nearby', _lotcontroller.getNearbyLots);
router.get('/slot/:slotId', _lotcontroller.getSlotById);
router.get('/', _lotcontroller.getAllLots);
router.get('/:id/slots', _lotcontroller.getLotSlots);
router.get('/:id', _lotcontroller.getLotById);

exports. default = router;
