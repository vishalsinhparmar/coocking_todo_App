const ingredientService = require('../services/ingredientService');
const { asyncHandler } = require('../utils/errorHandler');
const { successResponse } = require('../utils/response');

class IngredientController {
  createIngredient = asyncHandler(async (req, res) => {
    const ingredient = await ingredientService.createIngredient(req.body);
    successResponse(res, ingredient, 'Ingredient created successfully', 201);
  });

  getIngredientById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const ingredient = await ingredientService.getIngredientById(id);
    successResponse(res, ingredient, 'Ingredient retrieved successfully');
  });

  getAllIngredients = asyncHandler(async (req, res) => {
    const filters = {};
    const options = {
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 10,
      sortBy: req.query.sortBy || 'name',
      sortOrder: req.query.sortOrder || 'asc',
    };

    if (req.query.category) filters.category = req.query.category;

    const result = await ingredientService.getAllIngredients(filters, options);
    successResponse(res, result, 'Ingredients retrieved successfully');
  });

  updateIngredient = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const ingredient = await ingredientService.updateIngredient(id, req.body);
    successResponse(res, ingredient, 'Ingredient updated successfully');
  });

  deleteIngredient = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const result = await ingredientService.deleteIngredient(id);
    successResponse(res, result, 'Ingredient deleted successfully');
  });

  searchIngredients = asyncHandler(async (req, res) => {
    const { keyword } = req.query;
    const ingredients = await ingredientService.searchIngredients(keyword);
    successResponse(res, ingredients, 'Ingredients retrieved successfully');
  });

  getSubstitutes = asyncHandler(async (req, res) => {
    const { ingredientName } = req.params;
    const { reason } = req.query;
    const substitutes = await ingredientService.getSubstitutes(ingredientName, reason);
    successResponse(res, substitutes, 'Substitutes retrieved successfully');
  });

  getCommonIngredients = asyncHandler(async (req, res) => {
    const ingredients = await ingredientService.getCommonIngredients();
    successResponse(res, ingredients, 'Common ingredients retrieved successfully');
  });

  getIngredientsByCategory = asyncHandler(async (req, res) => {
    const { category } = req.params;
    const ingredients = await ingredientService.getIngredientsByCategory(category);
    successResponse(res, ingredients, 'Ingredients retrieved successfully');
  });

  getIngredientsBySeason = asyncHandler(async (req, res) => {
    const { season } = req.params;
    const ingredients = await ingredientService.getIngredientsBySeason(season);
    successResponse(res, ingredients, 'Ingredients retrieved successfully');
  });
}

module.exports = new IngredientController();
