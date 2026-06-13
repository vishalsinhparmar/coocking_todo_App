import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChefHat, Utensils, ShoppingCart, TrendingUp } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ChefHat className="w-8 h-8 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">AI Cooking Planner</span>
          </div>
          <div className="space-x-4">
            <Link to="/login" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">Login</Link>
            <Link to="/register" className="btn-primary">Get Started</Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            AI-Powered Meal Planning Made Simple
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Plan your meals, manage your grocery lists, and stay within budget with intelligent recommendations.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/register" className="btn-primary text-lg px-8 py-4">
              Start Free Trial
            </Link>
            <Link to="/login" className="btn-secondary text-lg px-8 py-4">
              Learn More
            </Link>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 mt-20">
          {[
            { icon: Utensils, title: 'Meal Planning', desc: 'AI-generated daily and weekly meal plans' },
            { icon: ShoppingCart, title: 'Grocery Lists', desc: 'Automatic grocery list generation' },
            { icon: TrendingUp, title: 'Budget Tracking', desc: 'Stay within your food budget' },
            { icon: ChefHat, title: 'Nutrition Goals', desc: 'Track your nutritional intake' },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="card text-center"
            >
              <feature.icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 dark:text-white">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Landing;
