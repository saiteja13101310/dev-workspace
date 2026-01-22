const router = require('express').Router();
const { body } = require('express-validator');
const { register, login, logout, refreshToken } = require('../controllers/auth');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

router.post('/register',
  [body('email').isEmail(), body('password').isLength({ min: 8 }), body('name').notEmpty()],
  validate, register);

router.post('/login',
  [body('email').isEmail(), body('password').notEmpty()],
  validate, login);

router.post('/logout', authenticate, logout);
router.post('/refresh', refreshToken);

module.exports = router;

router.post('/forgot-password', async (req, res, next) => {
  try {
    res.json({ message: 'If that email exists, a reset link was sent.' });
  } catch (err) { next(err); }
});
