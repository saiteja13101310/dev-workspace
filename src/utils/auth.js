const jwt = require('jsonwebtoken');
const settings = require('../config/settings');

const signToken = (id, options = {}) =>
  jwt.sign({ id }, settings.jwt.secret, {
    expiresIn: options.expiresIn || settings.jwt.expiresIn,
    ...options,
  });

const signRefreshToken = (id) =>
  jwt.sign({ id, type: 'refresh' }, settings.jwt.secret, {
    expiresIn: settings.jwt.refreshExpiresIn,
  });

module.exports = { signToken, signRefreshToken };
