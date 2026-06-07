const postServices = require('../services/postServices');
const APIError = require('../utils/APIError');

const getAllPosts = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
    const search = req.query.search || '';
    const result = await postServices.getAllPosts(page, limit, search);
    return res.json(result);
  } catch (err) {
    next(err);
  }
};

const getPostById = async (req, res, next) => {
  try {
    const post = await postServices.getPostById(req.params.id);
    if (!post) {
      return next(new APIError('Post not found', 404));
    }
    return res.json(post);
  } catch (err) {
    next(err);
  }
};

const createPost = async (req, res, next) => {
  try {
    const post = await postServices.createPost(req.body);
    return res.status(201).json({ message: 'Post created', post });
  } catch (err) {
    next(err);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const post = await postServices.updatePost(req.params.id, req.body);
    if (!post) {
      return next(new APIError('Post not found', 404));
    }
    return res.json({ message: 'Post updated', post });
  } catch (err) {
    next(err);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const post = await postServices.deletePost(req.params.id);
    if (!post) {
      return next(new APIError('Post not found', 404));
    }
    return res.json({ message: 'Post deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
