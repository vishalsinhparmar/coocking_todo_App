const groceryService = require('../services/groceryService');
const { asyncHandler } = require('../utils/errorHandler');
const { successResponse } = require('../utils/response');
const { SUCCESS_MESSAGES } = require('../constants');

class GroceryController {
  createGroceryList = asyncHandler(async (req, res) => {
    const { mealPlanId } = req.body;
    const groceryList = await groceryService.createGroceryList(req.user._id, mealPlanId);
    successResponse(res, groceryList, SUCCESS_MESSAGES.GROCERY_LIST_CREATED, 201);
  });

  getGroceryListById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const groceryList = await groceryService.getGroceryListById(id, req.user._id);
    successResponse(res, groceryList, 'Grocery list retrieved successfully');
  });

  getUserGroceryLists = asyncHandler(async (req, res) => {
    const groceryLists = await groceryService.getUserGroceryLists(req.user._id);
    successResponse(res, groceryLists, 'Grocery lists retrieved successfully');
  });

  updateGroceryList = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const groceryList = await groceryService.updateGroceryList(id, req.user._id, req.body);
    successResponse(res, groceryList, 'Grocery list updated successfully');
  });

  deleteGroceryList = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const result = await groceryService.deleteGroceryList(id, req.user._id);
    successResponse(res, result, 'Grocery list deleted successfully');
  });

  updateItemPurchasedStatus = asyncHandler(async (req, res) => {
    const { id, itemId } = req.params;
    const { purchased } = req.body;
    const groceryList = await groceryService.updateItemPurchasedStatus(id, req.user._id, itemId, purchased);
    successResponse(res, groceryList, 'Item status updated successfully');
  });

  markAsCompleted = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const groceryList = await groceryService.markAsCompleted(id, req.user._id);
    successResponse(res, groceryList, 'Grocery list marked as completed');
  });

  generateWeeklyGroceryList = asyncHandler(async (req, res) => {
    const { weekStart } = req.body;
    const groceryList = await groceryService.generateWeeklyGroceryList(req.user._id, weekStart);
    successResponse(res, groceryList, 'Weekly grocery list generated successfully', 201);
  });
}

module.exports = new GroceryController();
