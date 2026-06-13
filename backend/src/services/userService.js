const userRepository = require('../repositories/UserRepository');
const { NotFoundError, UnauthorizedError } = require('../utils/errorHandler');
const { SUCCESS_MESSAGES } = require('../constants');
const logger = require('../utils/logger');

class UserService {
  async getProfile(userId) {
    const user = await userRepository.findById(userId);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }

    return user;
  }

  async updateProfile(userId, updateData) {
    const user = await userRepository.updateById(userId, updateData);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }

    logger.info(`Profile updated for user: ${userId}`);
    
    return user;
  }

  async changePassword(userId, currentPassword, newPassword) {
    const user = await userRepository.findByIdWithPassword(userId);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }

    const isPasswordValid = await user.comparePassword(currentPassword);
    
    if (!isPasswordValid) {
      throw new UnauthorizedError('Current password is incorrect');
    }

    await userRepository.updatePassword(userId, newPassword);
    
    logger.info(`Password changed for user: ${userId}`);
    
    return { message: SUCCESS_MESSAGES.PASSWORD_CHANGED };
  }

  async deleteAccount(userId) {
    const user = await userRepository.deleteById(userId);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }

    logger.info(`Account deleted for user: ${userId}`);
    
    return { message: 'Account deleted successfully' };
  }

  async getAllUsers(filters = {}, options = {}) {
    const users = await userRepository.findAll(filters, options);
    const total = await userRepository.countDocuments(filters);
    
    return {
      users,
      total,
      page: options.page || 1,
      limit: options.limit || 10,
    };
  }

  async getUserById(userId) {
    const user = await userRepository.findById(userId);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }

    return user;
  }
}

module.exports = new UserService();
