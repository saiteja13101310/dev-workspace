/**
 * Utility helpers — dev-workspace
 */

const paginate = (total, page = 1, limit = 20) => ({
  total,
  page: parseInt(page),
  limit: parseInt(limit),
  totalPages: Math.ceil(total / limit),
  hasNext: page * limit < total,
  hasPrev: page > 1,
});

const pick = (obj, keys) =>
  keys.reduce((acc, k) => (k in obj ? { ...acc, [k]: obj[k] } : acc), {});

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

module.exports = { paginate, pick, sleep };
