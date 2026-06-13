const userRepository = require('../repositories/UserRepository');
const recipeRepository = require('../repositories/RecipeRepository');
const mealPlanRepository = require('../repositories/MealPlanRepository');
const groceryListRepository = require('../repositories/GroceryListRepository');
const { asyncHandler } = require('../utils/errorHandler');
const { successResponse } = require('../utils/response');

class AdminController {
  getDashboard = asyncHandler(async (req, res) => {
    const totalUsers = await userRepository.countDocuments();
    const totalRecipes = await recipeRepository.countDocuments();
    const totalMealPlans = await mealPlanRepository.countDocuments();
    const totalGroceryLists = await groceryListRepository.countDocuments();

    const recentUsers = await userRepository.findAll({}, { page: 1, limit: 5, sortBy: 'createdAt', sortOrder: 'desc' });
    const recentRecipes = await recipeRepository.findAll({}, { page: 1, limit: 5, sortBy: 'createdAt', sortOrder: 'desc' });

    const dashboard = {
      statistics: {
        totalUsers,
        totalRecipes,
        totalMealPlans,
        totalGroceryLists,
      },
      recentUsers: recentUsers,
      recentRecipes: recentRecipes.recipes,
    };

    successResponse(res, dashboard, 'Dashboard data retrieved successfully');
  });

  getUsers = asyncHandler(async (req, res) => {
    const options = {
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 10,
      sortBy: req.query.sortBy || 'createdAt',
      sortOrder: req.query.sortOrder || 'desc',
    };

    const filters = {};
    if (req.query.role) filters.role = req.query.role;
    if (req.query.isVerified) filters.isVerified = req.query.isVerified === 'true';

    const users = await userRepository.findAll(filters, options);
    const total = await userRepository.countDocuments(filters);

    successResponse(res, { users, total, ...options }, 'Users retrieved successfully');
  });

  getAnalytics = asyncHandler(async (req, res) => {
    const userGrowth = await this.getUserGrowth();
    const recipeUsage = await this.getRecipeUsage();
    const mealPlanAnalytics = await this.getMealPlanAnalytics();

    const analytics = {
      userGrowth,
      recipeUsage,
      mealPlanAnalytics,
    };

    successResponse(res, analytics, 'Analytics retrieved successfully');
  });

  async getUserGrowth() {
    const users = await userRepository.findAll({});
    const monthlyData = {};

    users.forEach(user => {
      const month = user.createdAt.toISOString().slice(0, 7);
      monthlyData[month] = (monthlyData[month] || 0) + 1;
    });

    return Object.entries(monthlyData).map(([month, count]) => ({ month, count }));
  }

  async getRecipeUsage() {
    const recipes = await recipeRepository.findAll({});
    const categoryData = {};

    recipes.forEach(recipe => {
      categoryData[recipe.category] = (categoryData[recipe.category] || 0) + 1;
    });

    return Object.entries(categoryData).map(([category, count]) => ({ category, count }));
  }

  async getMealPlanAnalytics() {
    const mealPlans = await mealPlanRepository.findAll({});
    const totalCost = mealPlans.reduce((sum, plan) => sum + (plan.totalCost || 0), 0);
    const avgCost = mealPlans.length > 0 ? totalCost / mealPlans.length : 0;

    return {
      totalPlans: mealPlans.length,
      totalCost,
      averageCost: avgCost,
    };
  }
}

module.exports = new AdminController();
