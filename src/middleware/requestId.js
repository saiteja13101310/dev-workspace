const { randomUUID } = require('crypto');
const { logger } = require('../utils/logger');

const requestId = (req, res, next) => {
  req.id = randomUUID();
  res.setHeader('X-Request-ID', req.id);
  const start = Date.now();
  res.on('finish', () => {
    logger.info(`${req.method} ${req.url} ${res.statusCode} ${Date.now()-start}ms [${req.id}]`);
  });
  next();
};

module.exports = { requestId };
