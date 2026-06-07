const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validate, validateParams } = require('../middlewares/validate');
const {
  createUserSchema,
  updateUserSchema,
  paramsIdSchema,
} = require('../validations/userValidation');

router.get('/', userController.getAllUsers);
router.get('/:id', validateParams(paramsIdSchema), userController.getUserById);
router.post('/', validate(createUserSchema), userController.createUser);
router.patch('/:id', validateParams(paramsIdSchema), validate(updateUserSchema), userController.updateUser);
router.put('/:id', validateParams(paramsIdSchema), validate(updateUserSchema), userController.updateUser);
router.delete('/:id', validateParams(paramsIdSchema), userController.deleteUser);

module.exports = router;
