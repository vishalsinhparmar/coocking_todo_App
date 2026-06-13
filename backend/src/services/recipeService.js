const recipeRepository = require('../repositories/RecipeRepository');
const { NotFoundError, ForbiddenError } = require('../utils/errorHandler');
const logger = require('../utils/logger');

class RecipeService {
  async createRecipe(recipeData, userId) {
    const recipe = await recipeRepository.create({
      ...recipeData,
      createdBy: userId,
    });

    logger.info(`Recipe created: ${recipe._id}`);
    
    return recipe;
  }

  async getRecipeById(recipeId) {
    const recipe = await recipeRepository.findById(recipeId);
    
    if (!recipe) {
      throw new NotFoundError('Recipe not found');
    }

    return recipe;
  }

  async getAllRecipes(filters = {}, options = {}) {
    const recipes = await recipeRepository.findAll(filters, options);
    const total = await recipeRepository.countDocuments(filters);
    
    return {
      recipes,
      total,
      page: options.page || 1,
      limit: options.limit || 10,
    };
  }

  async updateRecipe(recipeId, userId, updateData) {
    const recipe = await recipeRepository.findById(recipeId);
    
    if (!recipe) {
      throw new NotFoundError('Recipe not found');
    }

    if (recipe.createdBy && recipe.createdBy.toString() !== userId.toString()) {
      throw new ForbiddenError('You do not have permission to update this recipe');
    }

    const updatedRecipe = await recipeRepository.updateById(recipeId, updateData);
    
    logger.info(`Recipe updated: ${recipeId}`);
    
    return updatedRecipe;
  }

  async deleteRecipe(recipeId, userId) {
    const recipe = await recipeRepository.findById(recipeId);
    
    if (!recipe) {
      throw new NotFoundError('Recipe not found');
    }

    if (recipe.createdBy && recipe.createdBy.toString() !== userId.toString()) {
      throw new ForbiddenError('You do not have permission to delete this recipe');
    }

    await recipeRepository.deleteById(recipeId);
    
    logger.info(`Recipe deleted: ${recipeId}`);
    
    return { message: 'Recipe deleted successfully' };
  }

  async searchRecipes(keyword) {
    const recipes = await recipeRepository.searchByKeyword(keyword);
    return recipes;
  }

  async getRecipesByCategory(category) {
    const recipes = await recipeRepository.findByCategory(category);
    return recipes;
  }

  async getRecipesByDietaryType(dietaryType) {
    const recipes = await recipeRepository.findByDietaryType(dietaryType);
    return recipes;
  }

  async approveRecipe(recipeId) {
    const recipe = await recipeRepository.approveRecipe(recipeId);
    
    if (!recipe) {
      throw new NotFoundError('Recipe not found');
    }

    logger.info(`Recipe approved: ${recipeId}`);
    
    return recipe;
  }
}

module.exports = new RecipeService();
