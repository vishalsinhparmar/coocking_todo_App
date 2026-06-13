const mongoose = require('mongoose');

const groceryItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    default: 1,
  },
  unit: {
    type: String,
    required: true,
  },
  estimatedCost: {
    type: Number,
    required: true,
    default: 0,
  },
  category: {
    type: String,
    enum: ['vegetables', 'fruits', 'dairy', 'meat', 'grains', 'spices', 'others'],
    default: 'others',
  },
  purchased: {
    type: Boolean,
    default: false,
  },
});

const groceryListSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  mealPlanId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MealPlan',
    default: null,
  },
  items: [groceryItemSchema],
  totalCost: {
    type: Number,
    default: 0,
  },
  budget: {
    type: Number,
    default: 0,
  },
  isWeekly: {
    type: Boolean,
    default: false,
  },
  weekStart: {
    type: Date,
    default: null,
  },
  weekEnd: {
    type: Date,
    default: null,
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

groceryListSchema.index({ userId: 1 });
groceryListSchema.index({ userId: 1, isCompleted: 1 });

groceryListSchema.methods.calculateTotalCost = function() {
  this.totalCost = this.items.reduce((total, item) => total + item.estimatedCost, 0);
  return this.totalCost;
};

module.exports = mongoose.model('GroceryList', groceryListSchema);
