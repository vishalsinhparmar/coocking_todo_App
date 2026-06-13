const MealPlan = require('../models/MealPlan');

class MealPlanRepository {
  async findById(id) {
    return await MealPlan.findById(id).populate('userId', 'name email').populate('breakfast.recipeId').populate('lunch.recipeId').populate('dinner.recipeId');
  }

  async findByUserId(userId) {
    return await MealPlan.find({ userId }).populate('breakfast.recipeId').populate('lunch.recipeId').populate('dinner.recipeId').sort({ date: -1 });
  }

  async findByUserIdAndDate(userId, date) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    return await MealPlan.findOne({
      userId,
      date: { $gte: startOfDay, $lte: endOfDay },
    }).populate('breakfast.recipeId').populate('lunch.recipeId').populate('dinner.recipeId');
  }

  async findByDateRange(userId, startDate, endDate) {
    return await MealPlan.find({
      userId,
      date: { $gte: startDate, $lte: endDate },
    }).populate('breakfast.recipeId').populate('lunch.recipeId').populate('dinner.recipeId').sort({ date: 1 });
  }

  async create(mealPlanData) {
    return await MealPlan.create(mealPlanData);
  }

  async updateById(id, updateData) {
    return await MealPlan.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  async deleteById(id) {
    return await MealPlan.findByIdAndDelete(id);
  }

  async findAll(filters = {}, options = {}) {
    const { page = 1, limit = 10, sortBy = 'date', sortOrder = 'desc' } = options;
    const skip = (page - 1) * limit;
    
    return await MealPlan.find(filters)
      .populate('userId', 'name email')
      .populate('breakfast.recipeId')
      .populate('lunch.recipeId')
      .populate('dinner.recipeId')
      .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
      .skip(skip)
      .limit(limit);
  }

  async countDocuments(filters = {}) {
    return await MealPlan.countDocuments(filters);
  }

  async getWeeklyPlans(userId, weekStart) {
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);
    
    return await MealPlan.find({
      userId,
      date: { $gte: weekStart, $lte: weekEnd },
    }).populate('breakfast.recipeId').populate('lunch.recipeId').populate('dinner.recipeId').sort({ date: 1 });
  }

  async getTotalNutritionForPeriod(userId, startDate, endDate) {
    const mealPlans = await this.findByDateRange(userId, startDate, endDate);
    
    const totalNutrition = {
      calories: 0,
      protein: 0,
      carbohydrates: 0,
      fats: 0,
      fiber: 0,
      cost: 0,
    };

    mealPlans.forEach(plan => {
      totalNutrition.calories += plan.totalCalories || 0;
      totalNutrition.protein += plan.breakfast?.nutrition?.protein || 0;
      totalNutrition.protein += plan.lunch?.nutrition?.protein || 0;
      totalNutrition.protein += plan.dinner?.nutrition?.protein || 0;
      totalNutrition.carbohydrates += plan.breakfast?.nutrition?.carbohydrates || 0;
      totalNutrition.carbohydrates += plan.lunch?.nutrition?.carbohydrates || 0;
      totalNutrition.carbohydrates += plan.dinner?.nutrition?.carbohydrates || 0;
      totalNutrition.fats += plan.breakfast?.nutrition?.fats || 0;
      totalNutrition.fats += plan.lunch?.nutrition?.fats || 0;
      totalNutrition.fats += plan.dinner?.nutrition?.fats || 0;
      totalNutrition.fiber += plan.breakfast?.nutrition?.fiber || 0;
      totalNutrition.fiber += plan.lunch?.nutrition?.fiber || 0;
      totalNutrition.fiber += plan.dinner?.nutrition?.fiber || 0;
      totalNutrition.cost += plan.totalCost || 0;
    });

    return totalNutrition;
  }
}

module.exports = new MealPlanRepository();
