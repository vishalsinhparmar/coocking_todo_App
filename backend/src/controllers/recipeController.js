const recipeService = require('../services/recipeService');
const { asyncHandler } = require('../utils/errorHandler');
const { successResponse } = require('../utils/response');

class RecipeController {
  createRecipe = asyncHandler(async (req, res) => {
    const recipe = await recipeService.createRecipe(req.body, req.user._id);
    successResponse(res, recipe, 'Recipe created successfully', 201);
  });

  getRecipeById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const recipe = await recipeService.getRecipeById(id);
    successResponse(res, recipe, 'Recipe retrieved successfully');
  });

  getAllRecipes = asyncHandler(async (req, res) => {
    const filters = {};
    const options = {
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 10,
      sortBy: req.query.sortBy || 'createdAt',
      sortOrder: req.query.sortOrder || 'desc',
    };

    if (req.query.category) filters.category = req.query.category;
    if (req.query.dietaryType) filters.dietaryType = req.query.dietaryType;

    const result = await recipeService.getAllRecipes(filters, options);
    successResponse(res, result, 'Recipes retrieved successfully');
  });

  updateRecipe = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const recipe = await recipeService.updateRecipe(id, req.user._id, req.body);
    successResponse(res, recipe, 'Recipe updated successfully');
  });

  deleteRecipe = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const result = await recipeService.deleteRecipe(id, req.user._id);
    successResponse(res, result, 'Recipe deleted successfully');
  });

  searchRecipes = asyncHandler(async (req, res) => {
    const { keyword } = req.query;
    const recipes = await recipeService.searchRecipes(keyword);
    successResponse(res, recipes, 'Recipes retrieved successfully');
  });

  getRecipesByCategory = asyncHandler(async (req, res) => {
    const { category } = req.params;
    const recipes = await recipeService.getRecipesByCategory(category);
    successResponse(res, recipes, 'Recipes retrieved successfully');
  });

  getRecipesByDietaryType = asyncHandler(async (req, res) => {
    const { dietaryType } = req.params;
    const recipes = await recipeService.getRecipesByDietaryType(dietaryType);
    successResponse(res, recipes, 'Recipes retrieved successfully');
  });

  approveRecipe = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const recipe = await recipeService.approveRecipe(id);
    successResponse(res, recipe, 'Recipe approved successfully');
  });
}

module.exports = new RecipeController();
