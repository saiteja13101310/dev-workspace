const Post = require('../models/Post');
const { paginate, truncate } = require('../utils/helpers'); = require('../utils/helpers');

const listPosts = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const posts = await Post.list({ limit: parseInt(limit), offset: (page-1)*limit });
    res.json({ posts, ...paginate(posts.length, page, limit) });
  } catch (err) { next(err); }
};

const getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) { next(err); }
};

const createPost = async (req, res, next) => {
  try {
    const post = await Post.create({ ...req.body, userId: req.user.id });
    res.status(201).json(post);
  } catch (err) { next(err); }
};

const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (post.user_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    res.json(await Post.update(req.params.id, req.body));
  } catch (err) { next(err); }
};

const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (post.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    await Post.delete(req.params.id);
    res.status(204).end();
  } catch (err) { next(err); }
};

module.exports = { listPosts, getPost, createPost, updatePost, deletePost };
