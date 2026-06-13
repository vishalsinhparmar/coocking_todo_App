const mealPlanRepository = require('../repositories/MealPlanRepository');
const aiService = require('./aiService');
const { NotFoundError } = require('../utils/errorHandler');
const logger = require('../utils/logger');

class BudgetService {
  async optimizeMealPlan(mealPlanId, targetBudget) {
    const mealPlan = await mealPlanRepository.findById(mealPlanId);
    
    if (!mealPlan) {
      throw new NotFoundError('Meal plan not found');
    }

    const optimizations = await aiService.optimizeBudget(mealPlan, targetBudget);
    
    logger.info(`Budget optimization generated for meal plan: ${mealPlanId}`);
    
    return optimizations;
  }

  async calculateDailyCost(userId, date) {
    const mealPlan = await mealPlanRepository.findByUserIdAndDate(userId, date);
    
    if (!mealPlan) {
      return { totalCost: 0, budget: 0, remaining: 0 };
    }

    const remaining = mealPlan.budget - mealPlan.totalCost;
    
    return {
      totalCost: mealPlan.totalCost,
      budget: mealPlan.budget,
      remaining,
      isOverBudget: remaining < 0,
    };
  }

  async calculateWeeklyCost(userId, weekStart) {
    const weeklyPlans = await mealPlanRepository.getWeeklyPlans(userId, new Date(weekStart));
    
    let totalCost = 0;
    let totalBudget = 0;
    
    weeklyPlans.forEach(plan => {
      totalCost += plan.totalCost || 0;
      totalBudget += plan.budget || 0;
    });

    const remaining = totalBudget - totalCost;
    
    return {
      totalCost,
      totalBudget,
      remaining,
      isOverBudget: remaining < 0,
      dailyAverage: totalCost / (weeklyPlans.length || 1),
    };
  }

  async calculateMonthlyCost(userId, year, month) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    
    const nutrition = await mealPlanRepository.getTotalNutritionForPeriod(userId, startDate, endDate);
    
    return {
      totalCost: nutrition.cost,
      totalCalories: nutrition.calories,
      dailyAverage: nutrition.cost / endDate.getDate(),
    };
  }

  async getBudgetAlerts(userId) {
    const today = new Date();
    const mealPlan = await mealPlanRepository.findByUserIdAndDate(userId, today);
    
    if (!mealPlan) {
      return { alerts: [] };
    }

    const alerts = [];
    const remaining = mealPlan.budget - mealPlan.totalCost;
    
    if (remaining < 0) {
      alerts.push({
        type: 'over_budget',
        message: `You are over budget by $${Math.abs(remaining).toFixed(2)}`,
        severity: 'high',
      });
    } else if (remaining < mealPlan.budget * 0.2) {
      alerts.push({
        type: 'near_budget',
        message: `You are nearing your budget limit. Remaining: $${remaining.toFixed(2)}`,
        severity: 'medium',
      });
    }

    return { alerts };
  }
}

module.exports = new BudgetService();
