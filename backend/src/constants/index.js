const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

const DIETARY_PREFERENCES = {
  VEGETARIAN: 'vegetarian',
  NON_VEGETARIAN: 'non-vegetarian',
  VEGAN: 'vegan',
  KETO: 'keto',
  HIGH_PROTEIN: 'high-protein',
  LOW_CARB: 'low-carb',
};

const FITNESS_GOALS = {
  WEIGHT_LOSS: 'weight-loss',
  WEIGHT_GAIN: 'weight-gain',
  MAINTENANCE: 'maintenance',
  MUSCLE_BUILDING: 'muscle-building',
};

const MEAL_TYPES = {
  BREAKFAST: 'breakfast',
  LUNCH: 'lunch',
  DINNER: 'dinner',
};

const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_EXISTS: 'User already exists',
  USER_NOT_FOUND: 'User not found',
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Forbidden access',
  VALIDATION_ERROR: 'Validation failed',
  INTERNAL_ERROR: 'Internal server error',
  TOKEN_EXPIRED: 'Token has expired',
  TOKEN_INVALID: 'Invalid token',
};

const SUCCESS_MESSAGES = {
  REGISTER_SUCCESS: 'Registration successful',
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logout successful',
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  MEAL_PLAN_CREATED: 'Meal plan created successfully',
  GROCERY_LIST_CREATED: 'Grocery list created successfully',
};

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

module.exports = {
  ROLES,
  DIETARY_PREFERENCES,
  FITNESS_GOALS,
  MEAL_TYPES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  HTTP_STATUS,
};
