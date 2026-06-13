import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetProfileQuery, useUpdateProfileMutation } from '../redux/api/apiSlice';
import { User, Mail, DollarSign, Users, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = () => {
  const navigate = useNavigate();
  const { data: profile, isLoading } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
  const [formData, setFormData] = useState({
    name: '',
    dietaryPreference: '',
    fitnessGoal: '',
    dailyBudget: 0,
    familyMembers: 1,
    cookingTime: 30,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(formData).unwrap();
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error.data?.message || 'Failed to update profile');
    }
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
            <button onClick={() => navigate('/dashboard')} className="text-gray-700 dark:text-gray-300">
              ← Back to Dashboard
            </button>
            <h1 className="text-xl font-bold dark:text-white">Profile Settings</h1>
            <div></div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="card mb-8">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-primary-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold dark:text-white">{profile?.name}</h2>
                <p className="text-gray-600 dark:text-gray-400">{profile?.email}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-bold mb-6 dark:text-white">Update Profile</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue={profile?.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Dietary Preference
                </label>
                <select
                  defaultValue={profile?.dietaryPreference}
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
                  defaultValue={profile?.fitnessGoal}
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
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Daily Budget ($)
                </label>
                <input
                  type="number"
                  defaultValue={profile?.dailyBudget}
                  onChange={(e) => setFormData({ ...formData, dailyBudget: parseFloat(e.target.value) })}
                  className="input-field"
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center">
                  <Users className="w-4 h-4 mr-2" />
                  Family Members
                </label>
                <input
                  type="number"
                  defaultValue={profile?.familyMembers}
                  onChange={(e) => setFormData({ ...formData, familyMembers: parseInt(e.target.value) })}
                  className="input-field"
                  min="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  Cooking Time (minutes)
                </label>
                <input
                  type="number"
                  defaultValue={profile?.cookingTime}
                  onChange={(e) => setFormData({ ...formData, cookingTime: parseInt(e.target.value) })}
                  className="input-field"
                  min="5"
                />
              </div>

              <button
                type="submit"
                disabled={isUpdating}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUpdating ? 'Updating...' : 'Update Profile'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
