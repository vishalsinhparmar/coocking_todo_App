import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useGetProfileQuery } from '../redux/api/apiSlice';
import { ChefHat, Calendar, ShoppingCart, TrendingUp, LogOut, User, Moon, Sun } from 'lucide-react';
import { logout } from '../redux/slices/authSlice';
import { toggleDarkMode } from '../redux/slices/uiSlice';

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { data: profile, isLoading } = useGetProfileQuery(undefined, {
    skip: !token,
  });
  const { darkMode } = useSelector((state) => state.ui);

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ChefHat className="w-8 h-8 text-primary-600" />
              <span className="text-2xl font-bold text-gray-900 dark:text-white">AI Cooking Planner</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => dispatch(toggleDarkMode())}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary-600"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {profile?.name || 'User'}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here's what's happening with your meal planning today.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Calendar, title: 'Meal Plans', desc: 'View your meal plans', link: '/meal-planner', color: 'bg-blue-500' },
            { icon: ShoppingCart, title: 'Grocery Lists', desc: 'Manage your groceries', link: '/grocery-list', color: 'bg-green-500' },
            { icon: TrendingUp, title: 'Nutrition', desc: 'Track nutrition', link: '/nutrition', color: 'bg-purple-500' },
            { icon: User, title: 'Profile', desc: 'Manage account', link: '/profile', color: 'bg-orange-500' },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.link)}
              className="card hover:scale-105 transition-transform"
            >
              <div className={`${item.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 dark:text-white">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{item.desc}</p>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-xl font-semibold mb-4 dark:text-white">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Daily Budget</span>
                <span className="font-semibold dark:text-white">${profile?.dailyBudget || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Family Members</span>
                <span className="font-semibold dark:text-white">{profile?.familyMembers || 1}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Dietary Preference</span>
                <span className="font-semibold dark:text-white capitalize">
                  {profile?.dietaryPreference || 'Not set'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Fitness Goal</span>
                <span className="font-semibold dark:text-white capitalize">
                  {profile?.fitnessGoal || 'Not set'}
                </span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-semibold mb-4 dark:text-white">Get Started</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Create your first meal plan to get started with AI-powered meal planning.
            </p>
            <button
              onClick={() => navigate('/meal-planner')}
              className="btn-primary w-full"
            >
              Create Meal Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
