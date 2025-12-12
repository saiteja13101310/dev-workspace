const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');
const { logger } = require('../utils/logger');

class User {
  static async findByEmail(email) {
    const { rows } = await pool.query(
      'SELECT * FROM users WHERE email = $1', [email.toLowerCase()]);
    return rows[0] || null;
  }

  static async findById(id) {
    const { rows } = await pool.query(
      'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = $1', [id]);
    return rows[0] || null;
  }

  static async create({ name, email, password, role = 'user' }) {
    const hash = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 12);
    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, role, created_at`,
      [name, email.toLowerCase(), hash, role]
    );
    logger.info(`User created: ${rows[0].id}`);
    return rows[0];
  }

  static async update(id, updates) {
    const fields = Object.keys(updates).map((k, i) => `${k} = $${i+2}`).join(', ');
    const { rows } = await pool.query(
      `UPDATE users SET ${fields}, updated_at = NOW() WHERE id = $1
       RETURNING id, name, email, role, updated_at`,
      [id, ...Object.values(updates)]
    );
    return rows[0];
  }

  static async delete(id) {
    await pool.query('DELETE FROM users WHERE id = $1', [id]);
    logger.info(`User deleted: ${id}`);
  }

  static async list({ limit = 20, offset = 0 } = {}) {
    const { rows } = await pool.query(
      'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]);
    return rows;
  }

  static async verifyPassword(plain, hash) {
    return bcrypt.compare(plain, hash);
  }
}

module.exports = User;
