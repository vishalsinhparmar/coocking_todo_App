const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
  recipeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Recipe',
    required: true,
  },
  mealName: {
    type: String,
    required: true,
  },
  ingredients: [{
    name: String,
    quantity: Number,
    unit: String,
  }],
  instructions: [{
    step: Number,
    description: String,
  }],
  nutrition: {
    calories: Number,
    protein: Number,
    carbohydrates: Number,
    fats: Number,
    fiber: Number,
  },
  estimatedCost: Number,
  cookingTime: Number,
});

const mealPlanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  breakfast: {
    type: mealSchema,
    default: null,
  },
  lunch: {
    type: mealSchema,
    default: null,
  },
  dinner: {
    type: mealSchema,
    default: null,
  },
  totalCalories: {
    type: Number,
    default: 0,
  },
  totalCost: {
    type: Number,
    default: 0,
  },
  budget: {
    type: Number,
    required: true,
  },
  dietaryPreference: {
    type: String,
    enum: ['vegetarian', 'non-vegetarian', 'vegan', 'keto', 'high-protein', 'low-carb'],
  },
  fitnessGoal: {
    type: String,
    enum: ['weight-loss', 'weight-gain', 'maintenance', 'muscle-building'],
  },
  familyMembers: {
    type: Number,
    default: 1,
  },
  cookingTime: {
    type: Number,
    default: 30,
  },
  isOptimized: {
    type: Boolean,
    default: false,
  },
  aiGenerated: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

mealPlanSchema.index({ userId: 1, date: 1 });
mealPlanSchema.index({ userId: 1 });

module.exports = mongoose.model('MealPlan', mealPlanSchema);
