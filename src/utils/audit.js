const { logger } = require('./logger');

const auditLog = (action, userId, details = {}) => {
  logger.info({
    audit: true,
    action,
    userId,
    details,
    timestamp: new Date().toISOString(),
  });
};

module.exports = { auditLog };
