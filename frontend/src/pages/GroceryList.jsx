import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateGroceryListMutation, useGetGroceryListsQuery } from '../redux/api/apiSlice';
import { ShoppingCart, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const GroceryList = () => {
  const navigate = useNavigate();
  const [createGroceryList, { isLoading }] = useCreateGroceryListMutation();
  const { data: groceryLists } = useGetGroceryListsQuery();
  const [mealPlanId, setMealPlanId] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!mealPlanId) {
      toast.error('Please enter a meal plan ID');
      return;
    }
    try {
      await createGroceryList({ mealPlanId }).unwrap();
      toast.success('Grocery list created successfully');
      setMealPlanId('');
    } catch (error) {
      toast.error(error.data?.message || 'Failed to create grocery list');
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
            <h1 className="text-xl font-bold dark:text-white">Grocery Lists</h1>
            <div></div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card">
            <div className="flex items-center space-x-2 mb-6">
              <ShoppingCart className="w-6 h-6 text-primary-600" />
              <h2 className="text-2xl font-bold dark:text-white">Create Grocery List</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Meal Plan ID
                </label>
                <input
                  type="text"
                  value={mealPlanId}
                  onChange={(e) => setMealPlanId(e.target.value)}
                  className="input-field"
                  placeholder="Enter meal plan ID"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Generate a meal plan first to get the ID
                </p>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Creating...' : 'Generate Grocery List'}
              </button>
            </form>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold dark:text-white">Your Grocery Lists</h2>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {groceryLists?.length || 0} lists
              </span>
            </div>

            <div className="space-y-4">
              {groceryLists && groceryLists.length > 0 ? (
                groceryLists.map((list) => (
                  <div key={list._id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold dark:text-white">
                          {new Date(list.createdAt).toLocaleDateString()}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Total Cost: ${list.totalCost?.toFixed(2)}
                        </p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded ${
                        list.isCompleted 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {list.isCompleted ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <p>Items: {list.items?.length || 0}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Plus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No grocery lists yet</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">Create your first grocery list</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroceryList;
