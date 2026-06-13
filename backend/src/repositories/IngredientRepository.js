const Ingredient = require('../models/Ingredient');

class IngredientRepository {
  async findById(id) {
    return await Ingredient.findById(id);
  }

  async findByName(name) {
    return await Ingredient.findOne({ name: name.toLowerCase() });
  }

  async findAll(filters = {}, options = {}) {
    const { page = 1, limit = 10, sortBy = 'name', sortOrder = 'asc' } = options;
    const skip = (page - 1) * limit;
    
    return await Ingredient.find(filters)
      .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
      .skip(skip)
      .limit(limit);
  }

  async create(ingredientData) {
    return await Ingredient.create(ingredientData);
  }

  async updateById(id, updateData) {
    return await Ingredient.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  async deleteById(id) {
    return await Ingredient.findByIdAndDelete(id);
  }

  async findByCategory(category) {
    return await Ingredient.find({ category });
  }

  async searchByName(keyword) {
    return await Ingredient.find({
      name: { $regex: keyword, $options: 'i' },
    });
  }

  async findCommonIngredients() {
    return await Ingredient.find({ isCommon: true });
  }

  async findBySeason(season) {
    return await Ingredient.find({ seasonality: season });
  }

  async findSubstitutes(ingredientName) {
    const ingredient = await this.findByName(ingredientName);
    if (!ingredient) return [];
    return ingredient.substitutes;
  }

  async countDocuments(filters = {}) {
    return await Ingredient.countDocuments(filters);
  }

  async findMultipleByNames(names) {
    const lowerCaseNames = names.map(name => name.toLowerCase());
    return await Ingredient.find({ name: { $in: lowerCaseNames } });
  }
}

module.exports = new IngredientRepository();
