const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { validate, validateParams } = require('../middlewares/validate');
const {
  createPostSchema,
  updatePostSchema,
  paramsIdSchema,
} = require('../validations/postValidation');

router.get('/', postController.getAllPosts);
router.get('/:id', validateParams(paramsIdSchema), postController.getPostById);
router.post('/', validate(createPostSchema), postController.createPost);
router.patch('/:id', validateParams(paramsIdSchema), validate(updatePostSchema), postController.updatePost);
router.put('/:id', validateParams(paramsIdSchema), validate(updatePostSchema), postController.updatePost);
router.delete('/:id', validateParams(paramsIdSchema), postController.deletePost);

module.exports = router;
