const { logger } = require('./logger');

const auditLog = (action, userId, details = {}, req = null) => {
  logger.info({
    audit: true,
    action,
    userId,
    details,
    ip: req?.ip || 'unknown',
    timestamp: new Date().toISOString(),
  });
};

module.exports = { auditLog };
