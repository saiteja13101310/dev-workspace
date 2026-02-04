const router = require('express').Router();
const authRoutes = require('./auth');
const userRoutes = require('./users');
const postRoutes = require('./posts');

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/posts', postRoutes);

const adminRoutes = require('./admin');
router.use('/admin', adminRoutes);

module.exports = router;
