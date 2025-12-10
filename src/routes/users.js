const router = require('express').Router();
const { body } = require('express-validator');
const { authenticate, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { getProfile, updateProfile, deleteAccount, listUsers } = require('../controllers/users');

router.get('/me', authenticate, getProfile);
router.put('/me', authenticate,
  [body('name').optional().isLength({ min: 2, max: 50 })],
  validate, updateProfile);
router.delete('/me', authenticate, deleteAccount);
router.get('/', authenticate, authorize('admin'), listUsers);

module.exports = router;
