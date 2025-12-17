/**
 * Utility helpers — dev-workspace
 * v2.0.0: Added omit, isValidEmail, capitalize, truncate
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

const omit = (obj, keys) =>
  Object.fromEntries(Object.entries(obj).filter(([k]) => !keys.includes(k)));

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const truncate = (s, n = 100) => s.length > n ? s.slice(0, n) + '...' : s;

module.exports = { paginate, pick, omit, sleep, isValidEmail, capitalize, truncate };
