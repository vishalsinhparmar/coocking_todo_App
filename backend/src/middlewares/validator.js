const { body, param, query, validationResult } = require('express-validator');
const { ValidationError } = require('../utils/errorHandler');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(error => ({
      field: error.path,
      message: error.msg,
    }));
    throw new ValidationError('Validation failed', formattedErrors);
  }
  
  next();
};

const registerValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email format')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  handleValidationErrors,
];

const loginValidation = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email format')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required'),
  handleValidationErrors,
];

const changePasswordValidation = [
  body('currentPassword')
    .notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .notEmpty().withMessage('New password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  handleValidationErrors,
];

const updateProfileValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('dietaryPreference')
    .optional()
    .isIn(['vegetarian', 'non-vegetarian', 'vegan', 'keto', 'high-protein', 'low-carb'])
    .withMessage('Invalid dietary preference'),
  body('fitnessGoal')
    .optional()
    .isIn(['weight-loss', 'weight-gain', 'maintenance', 'muscle-building'])
    .withMessage('Invalid fitness goal'),
  body('dailyBudget')
    .optional()
    .isFloat({ min: 0 }).withMessage('Budget must be a positive number'),
  body('familyMembers')
    .optional()
    .isInt({ min: 1 }).withMessage('Family members must be at least 1'),
  body('cookingTime')
    .optional()
    .isInt({ min: 5 }).withMessage('Cooking time must be at least 5 minutes'),
  handleValidationErrors,
];

const mealPlanValidation = [
  body('budget')
    .notEmpty().withMessage('Budget is required')
    .isFloat({ min: 0 }).withMessage('Budget must be a positive number'),
  body('dietaryPreference')
    .optional()
    .isIn(['vegetarian', 'non-vegetarian', 'vegan', 'keto', 'high-protein', 'low-carb'])
    .withMessage('Invalid dietary preference'),
  body('fitnessGoal')
    .optional()
    .isIn(['weight-loss', 'weight-gain', 'maintenance', 'muscle-building'])
    .withMessage('Invalid fitness goal'),
  body('familyMembers')
    .optional()
    .isInt({ min: 1 }).withMessage('Family members must be at least 1'),
  body('cookingTime')
    .optional()
    .isInt({ min: 5 }).withMessage('Cooking time must be at least 5 minutes'),
  body('availableIngredients')
    .optional()
    .isArray().withMessage('Available ingredients must be an array'),
  handleValidationErrors,
];

const recipeValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Recipe title is required'),
  body('category')
    .notEmpty().withMessage('Category is required')
    .isIn(['breakfast', 'lunch', 'dinner', 'snack', 'dessert'])
    .withMessage('Invalid category'),
  body('dietaryType')
    .notEmpty().withMessage('Dietary type is required')
    .isIn(['vegetarian', 'non-vegetarian', 'vegan', 'keto', 'high-protein', 'low-carb'])
    .withMessage('Invalid dietary type'),
  body('ingredients')
    .isArray({ min: 1 }).withMessage('At least one ingredient is required'),
  body('instructions')
    .isArray({ min: 1 }).withMessage('At least one instruction is required'),
  body('nutrition.calories')
    .isFloat({ min: 0 }).withMessage('Calories must be a positive number'),
  body('nutrition.protein')
    .isFloat({ min: 0 }).withMessage('Protein must be a positive number'),
  body('estimatedCost')
    .isFloat({ min: 0 }).withMessage('Estimated cost must be a positive number'),
  handleValidationErrors,
];

const idValidation = [
  param('id')
    .isMongoId().withMessage('Invalid ID format'),
  handleValidationErrors,
];

const paginationValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('sortBy')
    .optional()
    .isIn(['createdAt', 'updatedAt', 'name', 'title', 'date'])
    .withMessage('Invalid sort field'),
  query('sortOrder')
    .optional()
    .isIn(['asc', 'desc']).withMessage('Sort order must be asc or desc'),
  handleValidationErrors,
];

module.exports = {
  registerValidation,
  loginValidation,
  changePasswordValidation,
  updateProfileValidation,
  mealPlanValidation,
  recipeValidation,
  idValidation,
  paginationValidation,
};
