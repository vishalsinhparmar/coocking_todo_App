const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate, authorize } = require('../middlewares/auth');
const { ROLES } = require('../constants');

router.get('/dashboard', authenticate, authorize(ROLES.ADMIN), adminController.getDashboard);
router.get('/users', authenticate, authorize(ROLES.ADMIN), adminController.getUsers);
router.get('/analytics', authenticate, authorize(ROLES.ADMIN), adminController.getAnalytics);

module.exports = router;
