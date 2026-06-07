const Post = require('../models/postModel');

const getAllPosts = async (page = 1, limit = 10, search = '') => {
  const filter = search
    ? { $or: [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ]}
    : {};
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    Post.find(filter).skip(skip).limit(limit).populate('userId', 'name email'),
    Post.countDocuments(filter),
  ]);
  return { data, page, limit, total, search };
};

const getPostById = async (id) => {
  return await Post.findById(id).populate('userId', 'name email');
};

const createPost = async (postData) => {
  return await Post.create(postData);
};

const updatePost = async (id, postData) => {
  return await Post.findByIdAndUpdate(id, postData, {
    new: true,
    runValidators: true,
  });
};

const deletePost = async (id) => {
  return await Post.findByIdAndDelete(id);
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
