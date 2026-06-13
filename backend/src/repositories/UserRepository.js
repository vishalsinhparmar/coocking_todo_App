const User = require('../models/User');

class UserRepository {
  async findById(id) {
    return await User.findById(id).select('-password -refreshToken');
  }

  async findByIdWithPassword(id) {
    return await User.findById(id).select('+password');
  }

  async findByEmail(email) {
    return await User.findOne({ email: email.toLowerCase() });
  }

  async findByEmailWithPassword(email) {
    return await User.findOne({ email: email.toLowerCase() }).select('+password');
  }

  async create(userData) {
    return await User.create(userData);
  }

  async updateById(id, updateData) {
    return await User.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  async deleteById(id) {
    return await User.findByIdAndDelete(id);
  }

  async updateRefreshToken(id, refreshToken) {
    return await User.findByIdAndUpdate(id, { refreshToken }, { new: true });
  }

  async clearRefreshToken(id) {
    return await User.findByIdAndUpdate(id, { refreshToken: null }, { new: true });
  }

  async findAll(filters = {}, options = {}) {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = options;
    const skip = (page - 1) * limit;
    
    return await User.find(filters)
      .select('-password -refreshToken')
      .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
      .skip(skip)
      .limit(limit);
  }

  async countDocuments(filters = {}) {
    return await User.countDocuments(filters);
  }

  async verifyEmail(id) {
    return await User.findByIdAndUpdate(id, { isVerified: true }, { new: true });
  }

  async updatePassword(id, newPassword) {
    return await User.findByIdAndUpdate(id, { password: newPassword }, { new: true });
  }
}

module.exports = new UserRepository();
