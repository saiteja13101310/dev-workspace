const User = require('../models/User');
const { pick } = require('../utils/helpers');
const { cache } = require('../utils/cache'); = require('../utils/helpers');

const getProfile = async (req, res, next) => {
  try {
    res.json(pick(req.user, ['id', 'name', 'email', 'role', 'created_at']));
  } catch (err) { next(err); }
};

const updateProfile = async (req, res, next) => {
  try {
    const user = await User.update(req.user.id, pick(req.body, ['name']));
    res.json(user);
  } catch (err) { next(err); }
};

const deleteAccount = async (req, res, next) => {
  try {
    await User.delete(req.user.id);
    res.status(204).end();
  } catch (err) { next(err); }
};

const listUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const users = await User.list({ limit: parseInt(limit), offset: (page-1)*limit });
    res.json({ users, page: parseInt(page) });
  } catch (err) { next(err); }
};

module.exports = { getProfile, updateProfile, deleteAccount, listUsers };
