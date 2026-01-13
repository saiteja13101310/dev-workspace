require('dotenv').config();
const bcrypt = require('bcryptjs');
const { pool } = require('../src/config/database');

async function seed() {
  console.log('Seeding database...');
  const hash = await bcrypt.hash('password123', 12);

  await pool.query(`
    INSERT INTO users (name, email, password, role) VALUES
    ('Admin User', 'admin@example.com', $1, 'admin'),
    ('Test User',  'user@example.com',  $1, 'user')
    ON CONFLICT (email) DO NOTHING
  `, [hash]);

  await pool.query(`
    INSERT INTO posts (title, content, user_id)
    SELECT 'Sample Post ' || s, 'Content for post ' || s,
      (SELECT id FROM users WHERE role = 'user' LIMIT 1)
    FROM generate_series(1, 10) AS s
    ON CONFLICT DO NOTHING
  `);

  console.log('Seeding complete — idempotent run finished.');
  await pool.end();
}

seed().catch(console.error);
