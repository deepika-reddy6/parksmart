"use strict";Object.defineProperty(exports, "__esModule", {value: true});var _express = require('express');
var _authcontroller = require('../controllers/auth.controller');
var _authmiddleware = require('../middleware/auth.middleware');

const router = _express.Router.call(void 0, );

router.post('/register', _authcontroller.register);
router.post('/login', _authcontroller.login);
router.post('/logout', _authmiddleware.authenticate, _authcontroller.logout);
router.post('/refresh-token', _authcontroller.refreshToken);
router.get('/me', _authmiddleware.authenticate, _authcontroller.getMe);

exports. default = router;
