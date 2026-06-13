const aiService = require('./aiService');
const ingredientRepository = require('../repositories/IngredientRepository');
const logger = require('../utils/logger');

class FridgeService {
  async suggestMeals(availableIngredients) {
    const suggestions = await aiService.suggestMealsFromFridge(availableIngredients);
    
    logger.info('Fridge mode meal suggestions generated');
    
    return suggestions;
  }

  async getIngredientDetails(ingredientNames) {
    const ingredients = await ingredientRepository.findMultipleByNames(ingredientNames);
    
    const ingredientMap = {};
    ingredients.forEach(ingredient => {
      ingredientMap[ingredient.name.toLowerCase()] = ingredient;
    });

    return ingredientMap;
  }

  async calculateCostSavings(availableIngredients, suggestedMeals) {
    let totalSavings = 0;
    
    suggestedMeals.forEach(meal => {
      totalSavings += meal.costSavings || 0;
    });

    return totalSavings;
  }
}

module.exports = new FridgeService();
