const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Recipe title is required'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['breakfast', 'lunch', 'dinner', 'snack', 'dessert'],
  },
  dietaryType: {
    type: String,
    enum: ['vegetarian', 'non-vegetarian', 'vegan', 'keto', 'high-protein', 'low-carb'],
    required: true,
  },
  ingredients: [{
    name: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    unit: {
      type: String,
      required: true,
    },
  }],
  instructions: [{
    step: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  }],
  nutrition: {
    calories: {
      type: Number,
      required: true,
      default: 0,
    },
    protein: {
      type: Number,
      required: true,
      default: 0,
    },
    carbohydrates: {
      type: Number,
      required: true,
      default: 0,
    },
    fats: {
      type: Number,
      required: true,
      default: 0,
    },
    fiber: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  estimatedCost: {
    type: Number,
    required: true,
    default: 0,
  },
  cookingTime: {
    type: Number,
    required: true,
    default: 30,
  },
  servings: {
    type: Number,
    required: true,
    default: 1,
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium',
  },
  imageUrl: {
    type: String,
    default: null,
  },
  tags: [{
    type: String,
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  isApproved: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

recipeSchema.index({ category: 1 });
recipeSchema.index({ dietaryType: 1 });
recipeSchema.index({ title: 'text', ingredients: 'text' });

module.exports = mongoose.model('Recipe', recipeSchema);
