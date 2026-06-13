const GroceryList = require('../models/GroceryList');

class GroceryListRepository {
  async findById(id) {
    return await GroceryList.findById(id).populate('userId', 'name email').populate('mealPlanId');
  }

  async findByUserId(userId) {
    return await GroceryList.find({ userId }).populate('mealPlanId').sort({ createdAt: -1 });
  }

  async findByUserIdAndStatus(userId, isCompleted) {
    return await GroceryList.find({ userId, isCompleted }).populate('mealPlanId').sort({ createdAt: -1 });
  }

  async create(groceryListData) {
    return await GroceryList.create(groceryListData);
  }

  async updateById(id, updateData) {
    return await GroceryList.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
  }

  async deleteById(id) {
    return await GroceryList.findByIdAndDelete(id);
  }

  async findAll(filters = {}, options = {}) {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = options;
    const skip = (page - 1) * limit;
    
    return await GroceryList.find(filters)
      .populate('userId', 'name email')
      .populate('mealPlanId')
      .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
      .skip(skip)
      .limit(limit);
  }

  async countDocuments(filters = {}) {
    return await GroceryList.countDocuments(filters);
  }

  async updateItemPurchasedStatus(listId, itemId, purchased) {
    const list = await GroceryList.findById(listId);
    if (!list) return null;
    
    const item = list.items.id(itemId);
    if (item) {
      item.purchased = purchased;
      await list.save();
    }
    
    return list;
  }

  async markAsCompleted(id) {
    return await GroceryList.findByIdAndUpdate(id, { isCompleted: true }, { new: true });
  }

  async getWeeklyGroceryList(userId, weekStart) {
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);
    
    return await GroceryList.findOne({
      userId,
      isWeekly: true,
      weekStart: { $gte: weekStart, $lte: weekEnd },
    }).populate('mealPlanId');
  }

  async findByMealPlanId(mealPlanId) {
    return await GroceryList.findOne({ mealPlanId });
  }
}

module.exports = new GroceryListRepository();
