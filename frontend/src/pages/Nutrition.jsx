import { useNavigate } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';

const Nutrition = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate('/dashboard')} className="text-gray-700 dark:text-gray-300">
              ← Back to Dashboard
            </button>
            <h1 className="text-xl font-bold dark:text-white">Nutrition Dashboard</h1>
            <div></div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8">
        <div className="card">
          <div className="flex items-center space-x-2 mb-6">
            <TrendingUp className="w-6 h-6 text-primary-600" />
            <h2 className="text-2xl font-bold dark:text-white">Nutrition Tracking</h2>
          </div>

          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Track your daily nutritional intake with detailed analytics.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Create meal plans to start tracking your nutrition data.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4 mt-8">
            {[
              { label: 'Calories', value: '0 kcal', color: 'bg-blue-500' },
              { label: 'Protein', value: '0g', color: 'bg-green-500' },
              { label: 'Carbs', value: '0g', color: 'bg-yellow-500' },
              { label: 'Fats', value: '0g', color: 'bg-red-500' },
            ].map((item, index) => (
              <div key={index} className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className={`${item.color} w-8 h-8 rounded-full mx-auto mb-2`}></div>
                <p className="text-2xl font-bold dark:text-white">{item.value}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
