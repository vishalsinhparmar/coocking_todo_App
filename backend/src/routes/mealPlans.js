const express = require('express');
const router = express.Router();
const mealPlanController = require('../controllers/mealPlanController');
const { authenticate } = require('../middlewares/auth');
const { mealPlanValidation, idValidation, paginationValidation } = require('../middlewares/validator');

router.post('/', authenticate, mealPlanValidation, mealPlanController.createMealPlan);
router.get('/', authenticate, paginationValidation, mealPlanController.getUserMealPlans);
router.get('/date', authenticate, mealPlanController.getMealPlanByDate);
router.get('/weekly', authenticate, mealPlanController.getWeeklyPlans);
router.post('/weekly', authenticate, mealPlanController.generateWeeklyPlan);
router.get('/nutrition', authenticate, mealPlanController.getNutritionSummary);
router.get('/:id', authenticate, idValidation, mealPlanController.getMealPlanById);
router.put('/:id', authenticate, idValidation, mealPlanController.updateMealPlan);
router.delete('/:id', authenticate, idValidation, mealPlanController.deleteMealPlan);

module.exports = router;
