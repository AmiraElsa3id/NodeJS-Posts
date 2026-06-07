const Joi = require('joi');

const createUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('user', 'admin', 'moderator'),
});

const updateUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50),
  email: Joi.string().email(),
  password: Joi.string().min(6),
  role: Joi.string().valid('user', 'admin', 'moderator'),
}).min(1);

const paramsIdSchema = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

module.exports = {
  createUserSchema,
  updateUserSchema,
  paramsIdSchema,
};
