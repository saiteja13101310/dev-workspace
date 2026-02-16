const jwt = require('jsonwebtoken');
const User = require('../models/User');
const settings = require('../config/settings');
const { logger } = require('../utils/logger');

const signToken = (id) =>
  jwt.sign({ id }, settings.jwt.secret, { expiresIn: settings.jwt.expiresIn });

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (await User.findByEmail(email)) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    const user = await User.create({ name, email, password });
    res.status(201).json({ user, token: signToken(user.id) });
  } catch (err) { next(err); }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findByEmail(email);
    if (!user || !(await User.verifyPassword(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    logger.info(`User login: ${user.id}`);
    const { auditLog } = require('../utils/audit');
    auditLog('user.login', user.id, { email: user.email });
    res.json({ user: { id: user.id, name: user.name, email: user.email }, token: signToken(user.id) });
  } catch (err) { next(err); }
};

const logout = (req, res) => res.json({ message: 'Logged out successfully' });

const refreshToken = async (req, res) => {
  try {
    const { refreshToken: token } = req.body;
    if (!token) return res.status(400).json({ error: 'Refresh token required' });
    const payload = jwt.verify(token, settings.jwt.secret);
    res.json({ token: signToken(payload.id) });
  } catch {
    res.status(401).json({ error: 'Invalid refresh token' });
  }
};

module.exports = { register, login, logout, refreshToken };
