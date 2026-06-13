const Recipe = require('../models/Recipe');

class RecipeRepository {
  async findById(id) {
    return await Recipe.findById(id).populate('createdBy', 'name email');
  }

  async findAll(filters = {}, options = {}) {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = options;
    const skip = (page - 1) * limit;
    
    return await Recipe.find(filters)
      .populate('createdBy', 'name email')
      .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
      .skip(skip)
      .limit(limit);
  }

  async create(recipeData) {
    return await Recipe.create(recipeData);
  }

  async updateById(id, updateData) {
    return await Recipe.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  async deleteById(id) {
    return await Recipe.findByIdAndDelete(id);
  }

  async findByCategory(category) {
    return await Recipe.find({ category, isApproved: true });
  }

  async findByDietaryType(dietaryType) {
    return await Recipe.find({ dietaryType, isApproved: true });
  }

  async searchByKeyword(keyword) {
    return await Recipe.find({
      $or: [
        { title: { $regex: keyword, $options: 'i' } },
        { 'ingredients.name': { $regex: keyword, $options: 'i' } },
        { tags: { $in: [new RegExp(keyword, 'i')] } },
      ],
      isApproved: true,
    });
  }

  async countDocuments(filters = {}) {
    return await Recipe.countDocuments(filters);
  }

  async findByCreatedBy(userId) {
    return await Recipe.find({ createdBy: userId });
  }

  async approveRecipe(id) {
    return await Recipe.findByIdAndUpdate(id, { isApproved: true }, { new: true });
  }
}

module.exports = new RecipeRepository();
