const { createLogger, format, transports } = require('winston');
const path = require('path');

const { combine, timestamp, errors, json, colorize, simple } = format;

const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(timestamp(), errors({ stack: true }), json()),
  transports: [
    new transports.File({ filename: path.join('logs', 'error.log'), level: 'error' }),
    new transports.File({ filename: path.join('logs', 'combined.log') }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new transports.Console({ format: combine(colorize(), simple()) }));
}

const withContext = (ctx) => ({
  info:  (msg) => logger.info(msg, ctx),
  warn:  (msg) => logger.warn(msg, ctx),
  error: (msg) => logger.error(msg, ctx),
});

module.exports = { logger, withContext };
