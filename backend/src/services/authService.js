const userRepository = require('../repositories/UserRepository');
const { generateAccessToken, generateRefreshToken } = require('../utils/jwt');
const { ConflictError, UnauthorizedError, NotFoundError } = require('../utils/errorHandler');
const { ERROR_MESSAGES, SUCCESS_MESSAGES } = require('../constants');
const logger = require('../utils/logger');

class AuthService {
  async register(userData) {
    const existingUser = await userRepository.findByEmail(userData.email);
    
    if (existingUser) {
      throw new ConflictError(ERROR_MESSAGES.USER_EXISTS);
    }

    const user = await userRepository.create(userData);
    logger.info(`New user registered: ${user.email}`);

    const accessToken = generateAccessToken(user._id, user.role);
    const refreshToken = generateRefreshToken(user._id);

    await userRepository.updateRefreshToken(user._id, refreshToken);

    return {
      user,
      accessToken,
      refreshToken,
    };
  }

  async login(email, password) {
    const user = await userRepository.findByEmailWithPassword(email);
    
    if (!user) {
      throw new UnauthorizedError(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    const isPasswordValid = await user.comparePassword(password);
    
    if (!isPasswordValid) {
      throw new UnauthorizedError(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    const accessToken = generateAccessToken(user._id, user.role);
    const refreshToken = generateRefreshToken(user._id);

    await userRepository.updateRefreshToken(user._id, refreshToken);

    logger.info(`User logged in: ${user.email}`);

    return {
      user,
      accessToken,
      refreshToken,
    };
  }

  async logout(userId) {
    await userRepository.clearRefreshToken(userId);
    logger.info(`User logged out: ${userId}`);
    return { message: SUCCESS_MESSAGES.LOGOUT_SUCCESS };
  }

  async refreshToken(refreshToken) {
    const user = await userRepository.findByEmailWithPassword(refreshToken.userId);
    
    if (!user || user.refreshToken !== refreshToken) {
      throw new UnauthorizedError(ERROR_MESSAGES.TOKEN_INVALID);
    }

    const accessToken = generateAccessToken(user._id, user.role);
    const newRefreshToken = generateRefreshToken(user._id);

    await userRepository.updateRefreshToken(user._id, newRefreshToken);

    return {
      accessToken,
      refreshToken: newRefreshToken,
    };
  }

  async verifyEmail(userId) {
    const user = await userRepository.verifyEmail(userId);
    
    if (!user) {
      throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
    }

    logger.info(`Email verified for user: ${userId}`);
    return { message: 'Email verified successfully' };
  }

  async forgotPassword(email) {
    const user = await userRepository.findByEmail(email);
    
    if (!user) {
      throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
    }

    const resetToken = generateRefreshToken(user._id);
    
    logger.info(`Password reset requested for: ${email}`);
    
    return {
      message: 'Password reset email sent',
      resetToken,
    };
  }

  async resetPassword(userId, newPassword) {
    const user = await userRepository.findById(userId);
    
    if (!user) {
      throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
    }

    await userRepository.updatePassword(userId, newPassword);
    
    logger.info(`Password reset for user: ${userId}`);
    
    return { message: 'Password reset successfully' };
  }
}

module.exports = new AuthService();
