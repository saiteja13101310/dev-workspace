const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30000,
});

const connectDB = async () => {
  const client = await pool.connect();
  console.log('[db] Connected');
  client.release();
};

module.exports = { pool, connectDB };
