const authService = require('../services/authService');
const { asyncHandler } = require('../utils/errorHandler');
const { successResponse } = require('../utils/response');
const { SUCCESS_MESSAGES } = require('../constants');

class AuthController {
  register = asyncHandler(async (req, res) => {
    const result = await authService.register(req.body);
    successResponse(res, result, SUCCESS_MESSAGES.REGISTER_SUCCESS, 201);
  });

  login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    successResponse(res, result, SUCCESS_MESSAGES.LOGIN_SUCCESS);
  });

  logout = asyncHandler(async (req, res) => {
    const result = await authService.logout(req.user._id);
    successResponse(res, result, SUCCESS_MESSAGES.LOGOUT_SUCCESS);
  });

  refreshToken = asyncHandler(async (req, res) => {
    const { refreshToken } = req.body;
    const result = await authService.refreshToken(refreshToken);
    successResponse(res, result, 'Token refreshed successfully');
  });

  forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body;
    const result = await authService.forgotPassword(email);
    successResponse(res, result, 'Password reset email sent');
  });

  resetPassword = asyncHandler(async (req, res) => {
    const { userId } = req.params;
    const { newPassword } = req.body;
    const result = await authService.resetPassword(userId, newPassword);
    successResponse(res, result, 'Password reset successful');
  });

  verifyEmail = asyncHandler(async (req, res) => {
    const { userId } = req.params;
    const result = await authService.verifyEmail(userId);
    successResponse(res, result, 'Email verified successfully');
  });
}

module.exports = new AuthController();
