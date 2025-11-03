import React, { useState } from 'react';
import { User, Mail, Calendar, Wallet, Settings, Bell, Shield, LogOut } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useBudget } from '../context/BudgetContext';

const Profile = () => {
  const { transactions, budgets, getStats } = useBudget();
  const stats = getStats();
  
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Budget User',
    email: 'user@budgetbuddy.com',
    joinDate: 'January 2024',
    currency: 'USD',
    notifications: true,
  });

  const handleSave = () => {
    // Save profile data (in a real app, this would save to backend/localStorage)
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setProfileData({ ...profileData, [field]: value });
  };

  // Calculate user statistics
  const totalTransactions = transactions.length;
  const activeBudgets = budgets.length;
  const accountAge = 'New User'; // Could calculate from join date
  const savingsRate = stats.income > 0 ? ((1 - stats.expenses / stats.income) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600 mt-1">Manage your account settings and preferences</p>
        </div>
        {!isEditing ? (
          <Button variant="primary" icon={Settings} onClick={() => setIsEditing(true)}>
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <Card>
            <div className="flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg mb-4">
                {profileData.name.charAt(0).toUpperCase()}
              </div>
              
              {isEditing ? (
                <Input
                  value={profileData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="mb-2 text-center"
                />
              ) : (
                <h2 className="text-2xl font-bold text-gray-900 mb-1">{profileData.name}</h2>
              )}
              
              {isEditing ? (
                <Input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="mb-4"
                />
              ) : (
                <p className="text-gray-600 mb-4">{profileData.email}</p>
              )}
              
              <div className="w-full space-y-3 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center">
                    <Calendar size={16} className="mr-2" />
                    Joined
                  </span>
                  <span className="font-medium text-gray-900">{profileData.joinDate}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center">
                    <Wallet size={16} className="mr-2" />
                    Currency
                  </span>
                  <span className="font-medium text-gray-900">{profileData.currency}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                <Bell size={20} className="mr-3 text-primary-600" />
                <span>Notifications</span>
              </button>
              <button className="w-full flex items-center px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                <Shield size={20} className="mr-3 text-primary-600" />
                <span>Privacy & Security</span>
              </button>
              <button className="w-full flex items-center px-4 py-3 text-left text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <LogOut size={20} className="mr-3" />
                <span>Sign Out</span>
              </button>
            </div>
          </Card>
        </div>

        {/* Account Statistics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Balance</p>
                <Wallet size={20} className="text-primary-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">
                ${stats.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-gray-500 mt-1">Current</p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Transactions</p>
                <User size={20} className="text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{totalTransactions}</p>
              <p className="text-xs text-gray-500 mt-1">Total</p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Budgets</p>
                <Settings size={20} className="text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{activeBudgets}</p>
              <p className="text-xs text-gray-500 mt-1">Active</p>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Savings</p>
                <Calendar size={20} className="text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{savingsRate}%</p>
              <p className="text-xs text-gray-500 mt-1">Rate</p>
            </div>
          </div>

          {/* Account Information */}
          <Card title="Account Information">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                {isEditing ? (
                  <Input
                    value={profileData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                ) : (
                  <p className="text-gray-900">{profileData.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                {isEditing ? (
                  <Input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                ) : (
                  <p className="text-gray-900">{profileData.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Member Since
                </label>
                <p className="text-gray-900">{profileData.joinDate}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Currency
                </label>
                {isEditing ? (
                  <select
                    value={profileData.currency}
                    onChange={(e) => handleChange('currency', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  >
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="CAD">CAD - Canadian Dollar</option>
                  </select>
                ) : (
                  <p className="text-gray-900">{profileData.currency} - US Dollar</p>
                )}
              </div>
            </div>
          </Card>

          {/* Preferences */}
          <Card title="Preferences">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Email Notifications</p>
                  <p className="text-sm text-gray-600">Receive budget alerts and updates</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profileData.notifications}
                    onChange={(e) => handleChange('notifications', e.target.checked)}
                    className="sr-only peer"
                    disabled={!isEditing}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Budget Warnings</p>
                  <p className="text-sm text-gray-600">Alert when approaching budget limits</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={true}
                    className="sr-only peer"
                    disabled={!isEditing}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Monthly Reports</p>
                  <p className="text-sm text-gray-600">Get monthly spending summaries</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={true}
                    className="sr-only peer"
                    disabled={!isEditing}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
