require('dotenv').config();
const { pool } = require('../src/config/database');

async function migrate() {
  console.log('Running migrations...');

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id          SERIAL PRIMARY KEY,
      name        VARCHAR(100) NOT NULL,
      email       VARCHAR(255) UNIQUE NOT NULL,
      password    VARCHAR(255) NOT NULL,
      role        VARCHAR(20) DEFAULT 'user',
      created_at  TIMESTAMPTZ DEFAULT NOW(),
      updated_at  TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS posts (
      id          SERIAL PRIMARY KEY,
      title       VARCHAR(200) NOT NULL,
      content     TEXT NOT NULL,
      user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
      created_at  TIMESTAMPTZ DEFAULT NOW(),
      updated_at  TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_posts_user_id ON posts(user_id);
    CREATE INDEX IF NOT EXISTS idx_users_email   ON users(email);

    CREATE TABLE IF NOT EXISTS password_resets (
      id         SERIAL PRIMARY KEY,
      user_id    INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      token      VARCHAR(64) NOT NULL,
      expires_at TIMESTAMPTZ NOT NULL
    );
  `);

  console.log('Migrations complete!');
  await pool.end();
}

migrate().catch(console.error);
