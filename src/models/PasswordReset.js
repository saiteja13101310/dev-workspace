const { pool } = require('../config/database');
const crypto = require('crypto');

class PasswordReset {
  static async create(userId) {
    const token = crypto.randomBytes(32).toString('hex');
    const expiry = new Date(Date.now() + 3600000); // 1 hour
    await pool.query(
      'INSERT INTO password_resets (user_id, token, expires_at) VALUES ($1, $2, $3) ON CONFLICT (user_id) DO UPDATE SET token=$2, expires_at=$3',
      [userId, token, expiry]);
    return token;
  }

  static async verify(token) {
    const { rows } = await pool.query(
      'SELECT * FROM password_resets WHERE token=$1 AND expires_at > NOW()', [token]);
    return rows[0] || null;
  }

  static async delete(userId) {
    await pool.query('DELETE FROM password_resets WHERE user_id=$1', [userId]);
  }
}

module.exports = PasswordReset;
