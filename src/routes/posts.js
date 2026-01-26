const router = require('express').Router();
const { body } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { listPosts, getPost, createPost, updatePost, deletePost } = require('../controllers/posts');

router.get('/', listPosts);
router.get('/search', async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) return res.json({ posts: [] });
    res.json({ posts: [], query: q, message: 'Search coming soon' });
  } catch (err) { next(err); }
});
router.get('/:id', getPost);
router.post('/', authenticate,
  [body('title').notEmpty().isLength({ max: 200 }), body('content').notEmpty()],
  validate, createPost);
router.put('/:id', authenticate, validate, updatePost);
router.delete('/:id', authenticate, deletePost);

module.exports = router;
