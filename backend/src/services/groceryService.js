const groceryListRepository = require('../repositories/GroceryListRepository');
const mealPlanRepository = require('../repositories/MealPlanRepository');
const aiService = require('./aiService');
const { NotFoundError } = require('../utils/errorHandler');
const { SUCCESS_MESSAGES } = require('../constants');
const logger = require('../utils/logger');

class GroceryService {
  async createGroceryList(userId, mealPlanId) {
    const mealPlan = await mealPlanRepository.findById(mealPlanId);
    
    if (!mealPlan) {
      throw new NotFoundError('Meal plan not found');
    }

    if (mealPlan.userId.toString() !== userId.toString()) {
      throw new NotFoundError('Meal plan not found');
    }

    const aiGeneratedList = await aiService.generateGroceryList(mealPlan);

    const groceryList = await groceryListRepository.create({
      userId,
      mealPlanId,
      items: aiGeneratedList.items,
      totalCost: aiGeneratedList.totalCost,
      budget: mealPlan.budget,
    });

    logger.info(`Grocery list created for user: ${userId}`);
    
    return groceryList;
  }

  async getGroceryListById(listId, userId) {
    const groceryList = await groceryListRepository.findById(listId);
    
    if (!groceryList) {
      throw new NotFoundError('Grocery list not found');
    }

    if (groceryList.userId.toString() !== userId.toString()) {
      throw new NotFoundError('Grocery list not found');
    }

    return groceryList;
  }

  async getUserGroceryLists(userId) {
    const groceryLists = await groceryListRepository.findByUserId(userId);
    return groceryLists;
  }

  async updateGroceryList(listId, userId, updateData) {
    const groceryList = await groceryListRepository.findById(listId);
    
    if (!groceryList) {
      throw new NotFoundError('Grocery list not found');
    }

    if (groceryList.userId.toString() !== userId.toString()) {
      throw new NotFoundError('Grocery list not found');
    }

    const updatedList = await groceryListRepository.updateById(listId, updateData);
    
    logger.info(`Grocery list updated: ${listId}`);
    
    return updatedList;
  }

  async deleteGroceryList(listId, userId) {
    const groceryList = await groceryListRepository.findById(listId);
    
    if (!groceryList) {
      throw new NotFoundError('Grocery list not found');
    }

    if (groceryList.userId.toString() !== userId.toString()) {
      throw new NotFoundError('Grocery list not found');
    }

    await groceryListRepository.deleteById(listId);
    
    logger.info(`Grocery list deleted: ${listId}`);
    
    return { message: 'Grocery list deleted successfully' };
  }

  async updateItemPurchasedStatus(listId, userId, itemId, purchased) {
    const groceryList = await groceryListRepository.findById(listId);
    
    if (!groceryList) {
      throw new NotFoundError('Grocery list not found');
    }

    if (groceryList.userId.toString() !== userId.toString()) {
      throw new NotFoundError('Grocery list not found');
    }

    const updatedList = await groceryListRepository.updateItemPurchasedStatus(listId, itemId, purchased);
    
    return updatedList;
  }

  async markAsCompleted(listId, userId) {
    const groceryList = await groceryListRepository.findById(listId);
    
    if (!groceryList) {
      throw new NotFoundError('Grocery list not found');
    }

    if (groceryList.userId.toString() !== userId.toString()) {
      throw new NotFoundError('Grocery list not found');
    }

    const updatedList = await groceryListRepository.markAsCompleted(listId);
    
    logger.info(`Grocery list marked as completed: ${listId}`);
    
    return updatedList;
  }

  async generateWeeklyGroceryList(userId, weekStart) {
    const weeklyPlans = await mealPlanRepository.getWeeklyPlans(userId, new Date(weekStart));
    
    if (!weeklyPlans || weeklyPlans.length === 0) {
      throw new NotFoundError('No meal plans found for this week');
    }

    const allIngredients = [];
    weeklyPlans.forEach(plan => {
      if (plan.breakfast?.ingredients) allIngredients.push(...plan.breakfast.ingredients);
      if (plan.lunch?.ingredients) allIngredients.push(...plan.lunch.ingredients);
      if (plan.dinner?.ingredients) allIngredients.push(...plan.dinner.ingredients);
    });

    const consolidatedMealPlan = {
      breakfast: { ingredients: allIngredients },
      lunch: { ingredients: [] },
      dinner: { ingredients: [] },
    };

    const aiGeneratedList = await aiService.generateGroceryList(consolidatedMealPlan);

    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);

    const groceryList = await groceryListRepository.create({
      userId,
      items: aiGeneratedList.items,
      totalCost: aiGeneratedList.totalCost,
      isWeekly: true,
      weekStart: new Date(weekStart),
      weekEnd,
    });

    logger.info(`Weekly grocery list generated for user: ${userId}`);
    
    return groceryList;
  }
}

module.exports = new GroceryService();
