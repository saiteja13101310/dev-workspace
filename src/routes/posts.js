const router = require('express').Router();
const { body } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { listPosts, getPost, createPost, updatePost, deletePost } = require('../controllers/posts');

router.get('/', listPosts);
router.get('/:id', getPost);
router.post('/', authenticate,
  [body('title').notEmpty().isLength({ max: 200 }), body('content').notEmpty().isLength({ max: 10000 })],
  validate, createPost);
router.put('/:id', authenticate, validate, updatePost);
router.delete('/:id', authenticate, deletePost);

module.exports = router;
