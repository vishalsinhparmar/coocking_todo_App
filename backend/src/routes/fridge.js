const express = require('express');
const router = express.Router();
const fridgeController = require('../controllers/fridgeController');
const { authenticate } = require('../middlewares/auth');

router.post('/suggest-meals', authenticate, fridgeController.suggestMeals);
router.post('/ingredient-details', authenticate, fridgeController.getIngredientDetails);
router.post('/cost-savings', authenticate, fridgeController.calculateCostSavings);

module.exports = router;
