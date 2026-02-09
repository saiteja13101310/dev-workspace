/**
 * In-memory cache with TTL — dev-workspace
 */
class Cache {
  constructor() { this.store = new Map(); }

  set(key, value, ttlMs = 5 * 60 * 1000) {
    this.store.set(key, { value, expiry: Date.now() + ttlMs });
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiry) { this.store.delete(key); return null; }
    return entry.value;
  }

  delete(key) { this.store.delete(key); }
  clear()      { this.store.clear(); }
  size()       { return this.store.size; }

  cleanup() {
    const now = Date.now();
    for (const [k, { expiry }] of this.store.entries()) {
      if (now > expiry) this.store.delete(k);
    }
  }
}

const cache = new Cache();
setInterval(() => cache.cleanup(), 10 * 60 * 1000);

  stats() {
    return { size: this.store.size };
  }
}

const cache = new Cache();
setInterval(() => cache.cleanup(), 10 * 60 * 1000);

module.exports = { Cache, cache };
