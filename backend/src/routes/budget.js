const express = require('express');
const router = express.Router();
const budgetController = require('../controllers/budgetController');
const { authenticate } = require('../middlewares/auth');

router.post('/optimize', authenticate, budgetController.optimizeMealPlan);
router.get('/daily', authenticate, budgetController.calculateDailyCost);
router.get('/weekly', authenticate, budgetController.calculateWeeklyCost);
router.get('/monthly', authenticate, budgetController.calculateMonthlyCost);
router.get('/alerts', authenticate, budgetController.getBudgetAlerts);

module.exports = router;
