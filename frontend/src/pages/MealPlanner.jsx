import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateMealPlanMutation, useGetMealPlansQuery } from '../redux/api/apiSlice';
import { ChefHat, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const MealPlanner = () => {
  const navigate = useNavigate();
  const [createMealPlan, { isLoading }] = useCreateMealPlanMutation();
  const { data: mealPlans } = useGetMealPlansQuery();
  const [formData, setFormData] = useState({
    budget: 50,
    dietaryPreference: '',
    fitnessGoal: '',
    cookingTime: 30,
    familyMembers: 1,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createMealPlan(formData).unwrap();
      toast.success('Meal plan created successfully');
      setFormData({
        budget: 50,
        dietaryPreference: '',
        fitnessGoal: '',
        cookingTime: 30,
        familyMembers: 1,
      });
    } catch (error) {
      toast.error(error.data?.message || 'Failed to create meal plan');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate('/dashboard')} className="text-gray-700 dark:text-gray-300">
              ← Back to Dashboard
            </button>
            <h1 className="text-xl font-bold dark:text-white">Meal Planner</h1>
            <div></div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card">
            <div className="flex items-center space-x-2 mb-6">
              <ChefHat className="w-6 h-6 text-primary-600" />
              <h2 className="text-2xl font-bold dark:text-white">Create Meal Plan</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Daily Budget ($)
                </label>
                <input
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: parseFloat(e.target.value) })}
                  className="input-field"
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Dietary Preference
                </label>
                <select
                  value={formData.dietaryPreference}
                  onChange={(e) => setFormData({ ...formData, dietaryPreference: e.target.value })}
                  className="input-field"
                >
                  <option value="">Select preference</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="non-vegetarian">Non-Vegetarian</option>
                  <option value="vegan">Vegan</option>
                  <option value="keto">Keto</option>
                  <option value="high-protein">High Protein</option>
                  <option value="low-carb">Low Carb</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Fitness Goal
                </label>
                <select
                  value={formData.fitnessGoal}
                  onChange={(e) => setFormData({ ...formData, fitnessGoal: e.target.value })}
                  className="input-field"
                >
                  <option value="">Select goal</option>
                  <option value="weight-loss">Weight Loss</option>
                  <option value="weight-gain">Weight Gain</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="muscle-building">Muscle Building</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Cooking Time (minutes)
                </label>
                <input
                  type="number"
                  value={formData.cookingTime}
                  onChange={(e) => setFormData({ ...formData, cookingTime: parseInt(e.target.value) })}
                  className="input-field"
                  min="5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Family Members
                </label>
                <input
                  type="number"
                  value={formData.familyMembers}
                  onChange={(e) => setFormData({ ...formData, familyMembers: parseInt(e.target.value) })}
                  className="input-field"
                  min="1"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Creating...' : 'Generate Meal Plan'}
              </button>
            </form>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold dark:text-white">Your Meal Plans</h2>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {mealPlans?.length || 0} plans
              </span>
            </div>

            <div className="space-y-4">
              {mealPlans && mealPlans.length > 0 ? (
                mealPlans.map((plan) => (
                  <div key={plan._id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold dark:text-white">
                          {new Date(plan.date).toLocaleDateString()}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Budget: ${plan.budget} | Cost: ${plan.totalCost?.toFixed(2)}
                        </p>
                      </div>
                      <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded">
                        {plan.dietaryPreference || 'General'}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <p>Calories: {plan.totalCalories}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Plus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No meal plans yet</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">Create your first meal plan</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealPlanner;
