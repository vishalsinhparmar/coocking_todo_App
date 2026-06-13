const fridgeService = require('../services/fridgeService');
const { asyncHandler } = require('../utils/errorHandler');
const { successResponse } = require('../utils/response');

class FridgeController {
  suggestMeals = asyncHandler(async (req, res) => {
    const { availableIngredients } = req.body;
    const suggestions = await fridgeService.suggestMeals(availableIngredients);
    successResponse(res, suggestions, 'Meal suggestions generated successfully');
  });

  getIngredientDetails = asyncHandler(async (req, res) => {
    const { ingredientNames } = req.body;
    const details = await fridgeService.getIngredientDetails(ingredientNames);
    successResponse(res, details, 'Ingredient details retrieved successfully');
  });

  calculateCostSavings = asyncHandler(async (req, res) => {
    const { availableIngredients, suggestedMeals } = req.body;
    const savings = await fridgeService.calculateCostSavings(availableIngredients, suggestedMeals);
    successResponse(res, { savings }, 'Cost savings calculated successfully');
  });
}

module.exports = new FridgeController();
