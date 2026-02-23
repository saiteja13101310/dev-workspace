const { pool } = require('../config/database');

class Post {
  static async list({ limit = 20, offset = 0 } = {}) {
    const { rows } = await pool.query(
      `SELECT p.*, u.name as author_name
       FROM posts p JOIN users u ON p.user_id = u.id
       ORDER BY p.created_at DESC LIMIT $1 OFFSET $2`,
      [limit, offset]);
    return rows;
  }

  static async findById(id) {
    const { rows } = await pool.query(
      `SELECT p.*, u.name as author_name
       FROM posts p JOIN users u ON p.user_id = u.id WHERE p.id = $1`, [id]);
    return rows[0] || null;
  }

  static async create({ title, content, userId }) {
    const { rows } = await pool.query(
      'INSERT INTO posts (title, content, user_id) VALUES ($1, $2, $3) RETURNING *',
      [title, content, userId]);
    return rows[0];
  }

  static async update(id, { title, content }) {
    const { rows } = await pool.query(
      'UPDATE posts SET title=$1, content=$2, updated_at=NOW() WHERE id=$3 RETURNING *',
      [title, content, id]);
    return rows[0];
  }

  static async delete(id) {
    await pool.query('DELETE FROM posts WHERE id = $1', [id]);
  }
}

Post.STATUS = { DRAFT: 'draft', PUBLISHED: 'published' };
module.exports = Post;
