const userService = require('../services/userService');
const { asyncHandler } = require('../utils/errorHandler');
const { successResponse } = require('../utils/response');
const { SUCCESS_MESSAGES } = require('../constants');

class UserController {
  getProfile = asyncHandler(async (req, res) => {
    const user = await userService.getProfile(req.user._id);
    successResponse(res, user, 'Profile retrieved successfully');
  });

  updateProfile = asyncHandler(async (req, res) => {
    const user = await userService.updateProfile(req.user._id, req.body);
    successResponse(res, user, SUCCESS_MESSAGES.PROFILE_UPDATED);
  });

  changePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const result = await userService.changePassword(req.user._id, currentPassword, newPassword);
    successResponse(res, result, SUCCESS_MESSAGES.PASSWORD_CHANGED);
  });

  deleteAccount = asyncHandler(async (req, res) => {
    const result = await userService.deleteAccount(req.user._id);
    successResponse(res, result, 'Account deleted successfully');
  });

  getAllUsers = asyncHandler(async (req, res) => {
    const options = {
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 10,
      sortBy: req.query.sortBy || 'createdAt',
      sortOrder: req.query.sortOrder || 'desc',
    };
    const result = await userService.getAllUsers({}, options);
    successResponse(res, result, 'Users retrieved successfully');
  });

  getUserById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const user = await userService.getUserById(id);
    successResponse(res, user, 'User retrieved successfully');
  });
}

module.exports = new UserController();
