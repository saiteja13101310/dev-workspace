const { logger } = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  logger.error({
    method: req.method,
    message: err.message, stack: err.stack, url: req.url });

  if (err.code === '23505') return res.status(409).json({ error: 'Resource already exists' });
  if (err.code === '23503') return res.status(404).json({ error: 'Referenced resource not found' });

  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  });
};

const notFound = (req, res) => {
  res.status(404).json({ error: `Route ${req.url} not found` });
};

module.exports = { errorHandler, notFound };
