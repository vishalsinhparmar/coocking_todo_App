const express = require('express');
const router = express.Router();
const groceryController = require('../controllers/groceryController');
const { authenticate } = require('../middlewares/auth');
const { idValidation } = require('../middlewares/validator');

router.post('/', authenticate, groceryController.createGroceryList);
router.post('/weekly', authenticate, groceryController.generateWeeklyGroceryList);
router.get('/', authenticate, groceryController.getUserGroceryLists);
router.get('/:id', authenticate, idValidation, groceryController.getGroceryListById);
router.put('/:id', authenticate, idValidation, groceryController.updateGroceryList);
router.delete('/:id', authenticate, idValidation, groceryController.deleteGroceryList);
router.patch('/:id/items/:itemId', authenticate, idValidation, groceryController.updateItemPurchasedStatus);
router.patch('/:id/complete', authenticate, idValidation, groceryController.markAsCompleted);

module.exports = router;
