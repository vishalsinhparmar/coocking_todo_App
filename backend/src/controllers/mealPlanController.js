const mealPlanService = require('../services/mealPlanService');
const { asyncHandler } = require('../utils/errorHandler');
const { successResponse } = require('../utils/response');
const { SUCCESS_MESSAGES } = require('../constants');

class MealPlanController {
  createMealPlan = asyncHandler(async (req, res) => {
    const mealPlan = await mealPlanService.createMealPlan(req.user._id, req.body);
    successResponse(res, mealPlan, SUCCESS_MESSAGES.MEAL_PLAN_CREATED, 201);
  });

  getMealPlanById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const mealPlan = await mealPlanService.getMealPlanById(id, req.user._id);
    successResponse(res, mealPlan, 'Meal plan retrieved successfully');
  });

  getUserMealPlans = asyncHandler(async (req, res) => {
    const mealPlans = await mealPlanService.getUserMealPlans(req.user._id);
    successResponse(res, mealPlans, 'Meal plans retrieved successfully');
  });

  getMealPlanByDate = asyncHandler(async (req, res) => {
    const { date } = req.query;
    const mealPlan = await mealPlanService.getMealPlanByDate(req.user._id, date);
    successResponse(res, mealPlan, 'Meal plan retrieved successfully');
  });

  updateMealPlan = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const mealPlan = await mealPlanService.updateMealPlan(id, req.user._id, req.body);
    successResponse(res, mealPlan, 'Meal plan updated successfully');
  });

  deleteMealPlan = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const result = await mealPlanService.deleteMealPlan(id, req.user._id);
    successResponse(res, result, 'Meal plan deleted successfully');
  });

  generateWeeklyPlan = asyncHandler(async (req, res) => {
    const { weekStart } = req.body;
    const weeklyPlans = await mealPlanService.generateWeeklyPlan(req.user._id, weekStart, req.body);
    successResponse(res, weeklyPlans, 'Weekly meal plan generated successfully', 201);
  });

  getWeeklyPlans = asyncHandler(async (req, res) => {
    const { weekStart } = req.query;
    const weeklyPlans = await mealPlanService.getWeeklyPlans(req.user._id, weekStart);
    successResponse(res, weeklyPlans, 'Weekly meal plans retrieved successfully');
  });

  getNutritionSummary = asyncHandler(async (req, res) => {
    const { startDate, endDate } = req.query;
    const nutrition = await mealPlanService.getNutritionSummary(req.user._id, startDate, endDate);
    successResponse(res, nutrition, 'Nutrition summary retrieved successfully');
  });
}

module.exports = new MealPlanController();
