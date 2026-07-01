"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }
var _bcryptjs = require('bcryptjs'); var _bcryptjs2 = _interopRequireDefault(_bcryptjs);

var _User = require('../models/User');
var _jwt = require('../utils/jwt');

 const register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    const normalizedEmail = _optionalChain([email, 'optionalAccess', _ => _.trim, 'call', _2 => _2(), 'access', _3 => _3.toLowerCase, 'call', _4 => _4()]);

    if (!name || !normalizedEmail || !phone || !password) {
      res.status(400).json({ success: false, message: 'All fields are required' });
      return;
    }

    const existingUser = await _User.User.findOne({ email: normalizedEmail });
    if (existingUser) {
      res.status(409).json({ success: false, message: 'Email already registered' });
      return;
    }

    const passwordHash = await _bcryptjs2.default.hash(password, 12);

    const user = await _User.User.create({
      name,
      email: normalizedEmail,
      phone,
      passwordHash,
      role: 'user',
    });

    const tokens = _jwt.generateTokens.call(void 0, {
      id: user._id.toString(),
      role: user.role,
      email: user.email,
    });

    user.refreshToken = tokens.refreshToken;
    await user.save();

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
        },
        ...tokens,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Registration failed' });
  }
}; exports.register = register;

 const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = _optionalChain([email, 'optionalAccess', _5 => _5.trim, 'call', _6 => _6(), 'access', _7 => _7.toLowerCase, 'call', _8 => _8()]);

    console.log('Login attempt:', { email: normalizedEmail });

    if (!normalizedEmail || !password) {
      console.log('Login failed: missing email or password');
      res.status(400).json({ success: false, message: 'Email and password required' });
      return;
    }

    const user = await _User.User.findOne({ email: normalizedEmail });
    if (!user) {
      console.log('Login failed: user not found for', normalizedEmail);
      res.status(401).json({ success: false, message: 'Invalid credentials' });
      return;
    }

    const isMatch = await _bcryptjs2.default.compare(password, user.passwordHash);
    if (!isMatch) {
      console.log('Login failed: wrong password for', normalizedEmail);
      res.status(401).json({ success: false, message: 'Invalid credentials' });
      return;
    }

    const tokens = _jwt.generateTokens.call(void 0, {
      id: user._id.toString(),
      role: user.role,
      email: user.email,
    });

    user.refreshToken = tokens.refreshToken;
    await user.save();

    res.json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
        },
        ...tokens,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Login failed' });
  }
}; exports.login = login;

 const logout = async (req, res) => {
  try {
    if (req.user) {
      await _User.User.findByIdAndUpdate(req.user.id, { refreshToken: null });
    }

    res.json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ success: false, message: 'Logout failed' });
  }
}; exports.logout = logout;

 const refreshToken = async (req, res) => {
  try {
    const { refreshToken: token } = req.body;

    if (!token) {
      res.status(400).json({ success: false, message: 'Refresh token required' });
      return;
    }

    const decoded = _jwt.verifyRefreshToken.call(void 0, token);
    const user = await _User.User.findById(decoded.id);

    if (!user || user.refreshToken !== token) {
      res.status(401).json({ success: false, message: 'Invalid refresh token' });
      return;
    }

    const tokens = _jwt.generateTokens.call(void 0, {
      id: user._id.toString(),
      role: user.role,
      email: user.email,
    });

    user.refreshToken = tokens.refreshToken;
    await user.save();

    res.json({
      success: true,
      data: tokens,
    });
  } catch (error) {
    console.error('Refresh token error:', error);
    res.status(401).json({ success: false, message: 'Invalid refresh token' });
  }
}; exports.refreshToken = refreshToken;

 const getMe = async (req, res) => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Not authenticated' });
      return;
    }

    const user = await _User.User.findById(req.user.id)
      .select('-passwordHash -refreshToken')
      .populate('vehicles');

    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    res.json({ success: true, data: user });
  } catch (error) {
    console.error('Get me error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch profile' });
  }
}; exports.getMe = getMe;
