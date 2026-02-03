const { randomUUID } = require('crypto');
const { logger } = require('../utils/logger');

const requestId = (req, res, next) => {
  req.id = randomUUID();
  req.startTime = Date.now();
  res.setHeader('X-Request-ID', req.id);
  res.on('finish', () => {
    const ms = Date.now() - req.startTime;
    res.setHeader('X-Response-Time', `${ms}ms`);
    logger.info(`${req.method} ${req.url} ${res.statusCode} ${ms}ms`);
  });
  next();
};

module.exports = { requestId };
