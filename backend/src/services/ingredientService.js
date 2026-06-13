const ingredientRepository = require('../repositories/IngredientRepository');
const aiService = require('./aiService');
const { NotFoundError } = require('../utils/errorHandler');
const logger = require('../utils/logger');

class IngredientService {
  async createIngredient(ingredientData) {
    const ingredient = await ingredientRepository.create(ingredientData);
    
    logger.info(`Ingredient created: ${ingredient.name}`);
    
    return ingredient;
  }

  async getIngredientById(ingredientId) {
    const ingredient = await ingredientRepository.findById(ingredientId);
    
    if (!ingredient) {
      throw new NotFoundError('Ingredient not found');
    }

    return ingredient;
  }

  async getAllIngredients(filters = {}, options = {}) {
    const ingredients = await ingredientRepository.findAll(filters, options);
    const total = await ingredientRepository.countDocuments(filters);
    
    return {
      ingredients,
      total,
      page: options.page || 1,
      limit: options.limit || 10,
    };
  }

  async updateIngredient(ingredientId, updateData) {
    const ingredient = await ingredientRepository.findById(ingredientId);
    
    if (!ingredient) {
      throw new NotFoundError('Ingredient not found');
    }

    const updatedIngredient = await ingredientRepository.updateById(ingredientId, updateData);
    
    logger.info(`Ingredient updated: ${ingredientId}`);
    
    return updatedIngredient;
  }

  async deleteIngredient(ingredientId) {
    const ingredient = await ingredientRepository.findById(ingredientId);
    
    if (!ingredient) {
      throw new NotFoundError('Ingredient not found');
    }

    await ingredientRepository.deleteById(ingredientId);
    
    logger.info(`Ingredient deleted: ${ingredientId}`);
    
    return { message: 'Ingredient deleted successfully' };
  }

  async searchIngredients(keyword) {
    const ingredients = await ingredientRepository.searchByName(keyword);
    return ingredients;
  }

  async getSubstitutes(ingredientName, reason) {
    const dbSubstitutes = await ingredientRepository.findSubstitutes(ingredientName);
    
    if (dbSubstitutes && dbSubstitutes.length > 0) {
      return dbSubstitutes;
    }

    const aiSubstitutes = await aiService.suggestIngredientSubstitutions(ingredientName, reason);
    
    return aiSubstitutes.substitutes || [];
  }

  async getCommonIngredients() {
    const ingredients = await ingredientRepository.findCommonIngredients();
    return ingredients;
  }

  async getIngredientsByCategory(category) {
    const ingredients = await ingredientRepository.findByCategory(category);
    return ingredients;
  }

  async getIngredientsBySeason(season) {
    const ingredients = await ingredientRepository.findBySeason(season);
    return ingredients;
  }
}

module.exports = new IngredientService();
