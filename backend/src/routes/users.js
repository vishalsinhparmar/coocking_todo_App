const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middlewares/auth');
const { changePasswordValidation, updateProfileValidation } = require('../middlewares/validator');
const { ROLES } = require('../constants');

router.get('/profile', authenticate, userController.getProfile);
router.put('/profile', authenticate, updateProfileValidation, userController.updateProfile);
router.put('/change-password', authenticate, changePasswordValidation, userController.changePassword);
router.delete('/account', authenticate, userController.deleteAccount);
router.get('/', authenticate, authorize(ROLES.ADMIN), userController.getAllUsers);
router.get('/:id', authenticate, authorize(ROLES.ADMIN), userController.getUserById);

module.exports = router;
