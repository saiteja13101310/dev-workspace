const { Pool } = require('pg');
const { logger } = require('../utils/logger');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: parseInt(process.env.DB_POOL_SIZE) || 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

pool.on('error', (err) => logger.error('Unexpected DB error:', err));

const connectDB = async () => {
  try {
    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();
    logger.info('[db] PostgreSQL connection established');
  } catch (err) {
    logger.error('[db] Connection failed:', err.message);
    throw err;
  }
};

const query = async (text, params) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  logger.debug(`query: ${text.substring(0,60)} [${Date.now()-start}ms]`);
  return res;
};

const transaction = async (cb) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await cb(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};

module.exports = { pool, query, transaction, connectDB };
