const budgetService = require('../services/budgetService');
const { asyncHandler } = require('../utils/errorHandler');
const { successResponse } = require('../utils/response');

class BudgetController {
  optimizeMealPlan = asyncHandler(async (req, res) => {
    const { mealPlanId, targetBudget } = req.body;
    const optimizations = await budgetService.optimizeMealPlan(mealPlanId, targetBudget);
    successResponse(res, optimizations, 'Budget optimization generated successfully');
  });

  calculateDailyCost = asyncHandler(async (req, res) => {
    const { date } = req.query;
    const cost = await budgetService.calculateDailyCost(req.user._id, date);
    successResponse(res, cost, 'Daily cost calculated successfully');
  });

  calculateWeeklyCost = asyncHandler(async (req, res) => {
    const { weekStart } = req.query;
    const cost = await budgetService.calculateWeeklyCost(req.user._id, weekStart);
    successResponse(res, cost, 'Weekly cost calculated successfully');
  });

  calculateMonthlyCost = asyncHandler(async (req, res) => {
    const { year, month } = req.query;
    const cost = await budgetService.calculateMonthlyCost(req.user._id, year, month);
    successResponse(res, cost, 'Monthly cost calculated successfully');
  });

  getBudgetAlerts = asyncHandler(async (req, res) => {
    const alerts = await budgetService.getBudgetAlerts(req.user._id);
    successResponse(res, alerts, 'Budget alerts retrieved successfully');
  });
}

module.exports = new BudgetController();
