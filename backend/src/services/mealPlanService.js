const mealPlanRepository = require('../repositories/MealPlanRepository');
const recipeRepository = require('../repositories/RecipeRepository');
const aiService = require('./aiService');
const { NotFoundError } = require('../utils/errorHandler');
const { SUCCESS_MESSAGES } = require('../constants');
const logger = require('../utils/logger');

class MealPlanService {
  async createMealPlan(userId, mealPlanData) {
    const { budget, dietaryPreference, fitnessGoal, cookingTime, availableIngredients, familyMembers, date } = mealPlanData;

    const aiGeneratedPlan = await aiService.generateMealPlan({
      budget,
      dietaryPreference,
      fitnessGoal,
      cookingTime,
      availableIngredients,
      familyMembers,
    });

    const mealPlan = await mealPlanRepository.create({
      userId,
      date: date || new Date(),
      budget,
      dietaryPreference,
      fitnessGoal,
      familyMembers,
      cookingTime,
      breakfast: aiGeneratedPlan.breakfast,
      lunch: aiGeneratedPlan.lunch,
      dinner: aiGeneratedPlan.dinner,
      totalCalories: aiGeneratedPlan.totalCalories,
      totalCost: aiGeneratedPlan.totalCost,
      aiGenerated: true,
    });

    logger.info(`Meal plan created for user: ${userId}`);
    
    return mealPlan;
  }

  async getMealPlanById(planId, userId) {
    const mealPlan = await mealPlanRepository.findById(planId);
    
    if (!mealPlan) {
      throw new NotFoundError('Meal plan not found');
    }

    if (mealPlan.userId.toString() !== userId.toString()) {
      throw new NotFoundError('Meal plan not found');
    }

    return mealPlan;
  }

  async getUserMealPlans(userId, options = {}) {
    const mealPlans = await mealPlanRepository.findByUserId(userId);
    return mealPlans;
  }

  async getMealPlanByDate(userId, date) {
    const mealPlan = await mealPlanRepository.findByUserIdAndDate(userId, date);
    return mealPlan;
  }

  async updateMealPlan(planId, userId, updateData) {
    const mealPlan = await mealPlanRepository.findById(planId);
    
    if (!mealPlan) {
      throw new NotFoundError('Meal plan not found');
    }

    if (mealPlan.userId.toString() !== userId.toString()) {
      throw new NotFoundError('Meal plan not found');
    }

    const updatedPlan = await mealPlanRepository.updateById(planId, updateData);
    
    logger.info(`Meal plan updated: ${planId}`);
    
    return updatedPlan;
  }

  async deleteMealPlan(planId, userId) {
    const mealPlan = await mealPlanRepository.findById(planId);
    
    if (!mealPlan) {
      throw new NotFoundError('Meal plan not found');
    }

    if (mealPlan.userId.toString() !== userId.toString()) {
      throw new NotFoundError('Meal plan not found');
    }

    await mealPlanRepository.deleteById(planId);
    
    logger.info(`Meal plan deleted: ${planId}`);
    
    return { message: 'Meal plan deleted successfully' };
  }

  async generateWeeklyPlan(userId, weekStart, preferences) {
    const weeklyPlans = [];
    const startDate = new Date(weekStart);
    
    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);
      
      const dailyPlan = await this.createMealPlan(userId, {
        ...preferences,
        date: currentDate,
      });
      
      weeklyPlans.push(dailyPlan);
    }

    logger.info(`Weekly meal plan generated for user: ${userId}`);
    
    return weeklyPlans;
  }

  async getWeeklyPlans(userId, weekStart) {
    const weeklyPlans = await mealPlanRepository.getWeeklyPlans(userId, new Date(weekStart));
    return weeklyPlans;
  }

  async getNutritionSummary(userId, startDate, endDate) {
    const nutrition = await mealPlanRepository.getTotalNutritionForPeriod(
      userId,
      new Date(startDate),
      new Date(endDate)
    );
    
    return nutrition;
  }
}

module.exports = new MealPlanService();
