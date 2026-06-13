const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');
const { authenticate, authorize } = require('../middlewares/auth');
const { recipeValidation, idValidation, paginationValidation } = require('../middlewares/validator');
const { ROLES } = require('../constants');

router.post('/', authenticate, recipeValidation, recipeController.createRecipe);
router.get('/', paginationValidation, recipeController.getAllRecipes);
router.get('/search', recipeController.searchRecipes);
router.get('/category/:category', recipeController.getRecipesByCategory);
router.get('/dietary/:dietaryType', recipeController.getRecipesByDietaryType);
router.get('/:id', idValidation, recipeController.getRecipeById);
router.put('/:id', authenticate, idValidation, recipeController.updateRecipe);
router.delete('/:id', authenticate, idValidation, recipeController.deleteRecipe);
router.patch('/:id/approve', authenticate, authorize(ROLES.ADMIN), idValidation, recipeController.approveRecipe);

module.exports = router;
