const mongoose = require('mongoose');

const substituteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  reason: {
    type: String,
    enum: ['budget', 'dietary', 'availability'],
    required: true,
  },
  nutritionDifference: {
    calories: Number,
    protein: Number,
    carbohydrates: Number,
    fats: Number,
  },
  priceDifference: {
    type: Number,
    default: 0,
  },
});

const ingredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Ingredient name is required'],
    unique: true,
    trim: true,
    lowercase: true,
  },
  category: {
    type: String,
    enum: ['vegetables', 'fruits', 'dairy', 'meat', 'grains', 'spices', 'oils', 'others'],
    required: true,
  },
  averagePrice: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'Price cannot be negative'],
  },
  unit: {
    type: String,
    required: true,
    enum: ['kg', 'g', 'l', 'ml', 'piece', 'dozen', 'cup', 'tablespoon', 'teaspoon'],
  },
  substitutes: [substituteSchema],
  nutrition: {
    calories: {
      type: Number,
      default: 0,
    },
    protein: {
      type: Number,
      default: 0,
    },
    carbohydrates: {
      type: Number,
      default: 0,
    },
    fats: {
      type: Number,
      default: 0,
    },
    fiber: {
      type: Number,
      default: 0,
    },
  },
  dietaryType: {
    type: String,
    enum: ['vegetarian', 'non-vegetarian', 'vegan'],
    default: 'vegetarian',
  },
  isCommon: {
    type: Boolean,
    default: false,
  },
  seasonality: {
    type: [String],
    enum: ['spring', 'summer', 'fall', 'winter', 'year-round'],
    default: ['year-round'],
  },
}, {
  timestamps: true,
});

ingredientSchema.index({ category: 1 });

module.exports = mongoose.model('Ingredient', ingredientSchema);
