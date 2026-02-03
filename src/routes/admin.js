const router = require('express').Router();
const { authenticate, authorize } = require('../middleware/auth');
const { pool } = require('../config/database');

router.get('/stats', authenticate, authorize('admin'), async (req, res, next) => {
  try {
    const [users, posts] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM users'),
      pool.query('SELECT COUNT(*) FROM posts'),
    ]);
    res.json({
      users: parseInt(users.rows[0].count),
      posts: parseInt(posts.rows[0].count),
    });
  } catch (err) { next(err); }
});

module.exports = router;
