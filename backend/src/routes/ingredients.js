const express = require('express');
const router = express.Router();
const ingredientController = require('../controllers/ingredientController');
const { authenticate, authorize } = require('../middlewares/auth');
const { idValidation, paginationValidation } = require('../middlewares/validator');
const { ROLES } = require('../constants');

router.post('/', authenticate, authorize(ROLES.ADMIN), ingredientController.createIngredient);
router.get('/', paginationValidation, ingredientController.getAllIngredients);
router.get('/search', ingredientController.searchIngredients);
router.get('/common', ingredientController.getCommonIngredients);
router.get('/category/:category', ingredientController.getIngredientsByCategory);
router.get('/season/:season', ingredientController.getIngredientsBySeason);
router.get('/:name/substitutes', ingredientController.getSubstitutes);
router.get('/:id', idValidation, ingredientController.getIngredientById);
router.put('/:id', authenticate, authorize(ROLES.ADMIN), idValidation, ingredientController.updateIngredient);
router.delete('/:id', authenticate, authorize(ROLES.ADMIN), idValidation, ingredientController.deleteIngredient);

module.exports = router;
