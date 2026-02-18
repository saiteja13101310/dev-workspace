/**
 * Utility helpers — dev-workspace
 * v3.0.0: Added formatDate, chunk, deepClone, retry
 */

// Used by all list controllers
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

const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const truncate = (s, n = 100) => s.length > n ? s.slice(0, n) + '...' : s;

const formatDate = (d) => new Date(d).toISOString().split('T')[0];

const chunk = (arr, size) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size));

const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

const retry = async (fn, attempts = 3, delay = 1000) => {
  for (let i = 0; i < attempts; i++) {
    try { return await fn(); }
    catch (e) { if (i === attempts - 1) throw e; await sleep(delay * (i + 1)); }
  }
};

module.exports = { paginate, pick, omit, sleep, isValidEmail, capitalize, truncate,
                   formatDate, chunk, deepClone, retry };
