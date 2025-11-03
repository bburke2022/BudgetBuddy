import React, { useState } from 'react';
import { useBudget } from '../context/BudgetContext';
import { Plus, Trash2, Edit, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Modal from '../components/ui/Modal';

const Budgets = () => {
  const { budgets, addBudget, deleteBudget, updateBudget } = useBudget();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  
  const [formData, setFormData] = useState({
    category: '',
    limit: '',
  });

  const categories = [
    'Food & Dining',
    'Transportation',
    'Shopping',
    'Entertainment',
    'Utilities',
    'Healthcare',
    'Education',
    'Other',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingBudget) {
      updateBudget(editingBudget.id, {
        ...editingBudget,
        category: formData.category,
        limit: parseFloat(formData.limit),
      });
    } else {
      addBudget({
        category: formData.category,
        limit: parseFloat(formData.limit),
      });
    }
    
    setIsModalOpen(false);
    setEditingBudget(null);
    setFormData({ category: '', limit: '' });
  };

  const handleEdit = (budget) => {
    setEditingBudget(budget);
    setFormData({
      category: budget.category,
      limit: budget.limit.toString(),
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this budget?')) {
      deleteBudget(id);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBudget(null);
    setFormData({ category: '', limit: '' });
  };

  const getBudgetStatus = (spent, limit) => {
    const percentage = (spent / limit) * 100;
    if (percentage >= 100) return { status: 'over', color: 'red', icon: AlertCircle };
    if (percentage >= 90) return { status: 'warning', color: 'yellow', icon: AlertCircle };
    if (percentage >= 70) return { status: 'caution', color: 'orange', icon: TrendingUp };
    return { status: 'good', color: 'green', icon: CheckCircle };
  };

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const overallPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Budgets</h1>
          <p className="text-gray-600 mt-1">Set and track your spending limits</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={() => setIsModalOpen(true)}>
          Add Budget
        </Button>
      </div>

      {/* Overall Budget Summary */}
      {budgets.length > 0 && (
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Overall Budget</h3>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">
                  ${totalSpent.toFixed(2)} / ${totalBudget.toFixed(2)}
                </p>
                <p className="text-sm text-gray-600">{overallPercentage.toFixed(1)}% used</p>
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className={`h-4 rounded-full transition-all ${
                  overallPercentage >= 100 
                    ? 'bg-red-500' 
                    : overallPercentage >= 90 
                    ? 'bg-yellow-500' 
                    : 'bg-green-500'
                }`}
                style={{ width: `${Math.min(overallPercentage, 100)}%` }}
              />
            </div>
            
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div>
                <p className="text-sm text-gray-600">Total Budget</p>
                <p className="text-lg font-semibold text-gray-900">${totalBudget.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Spent</p>
                <p className="text-lg font-semibold text-gray-900">${totalSpent.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Remaining</p>
                <p className={`text-lg font-semibold ${
                  totalBudget - totalSpent >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  ${Math.max(0, totalBudget - totalSpent).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Budget List */}
      {budgets.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="text-gray-400" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No budgets yet</h3>
            <p className="text-gray-600 mb-6">Create budgets to track your spending by category</p>
            <Button variant="primary" icon={Plus} onClick={() => setIsModalOpen(true)}>
              Create Your First Budget
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {budgets.map((budget) => {
            const percentage = (budget.spent / budget.limit) * 100;
            const remaining = budget.limit - budget.spent;
            const { status, color, icon: StatusIcon } = getBudgetStatus(budget.spent, budget.limit);
            
            const colorClasses = {
              red: {
                bg: 'bg-red-50',
                border: 'border-red-200',
                text: 'text-red-700',
                icon: 'text-red-600',
                bar: 'bg-red-500',
              },
              yellow: {
                bg: 'bg-yellow-50',
                border: 'border-yellow-200',
                text: 'text-yellow-700',
                icon: 'text-yellow-600',
                bar: 'bg-yellow-500',
              },
              orange: {
                bg: 'bg-orange-50',
                border: 'border-orange-200',
                text: 'text-orange-700',
                icon: 'text-orange-600',
                bar: 'bg-orange-500',
              },
              green: {
                bg: 'bg-green-50',
                border: 'border-green-200',
                text: 'text-green-700',
                icon: 'text-green-600',
                bar: 'bg-green-500',
              },
            };
            
            const colors = colorClasses[color];
            
            return (
              <Card key={budget.id} className={`border-2 ${colors.border} ${colors.bg}`}>
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${colors.bg}`}>
                        <StatusIcon className={colors.icon} size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{budget.category}</h3>
                        <p className="text-sm text-gray-600">
                          {percentage >= 100 ? 'Over budget!' : 
                           percentage >= 90 ? 'Almost there' : 
                           percentage >= 70 ? 'On track' : 'Looking good'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(budget)}
                        className="p-2 text-gray-600 hover:bg-white rounded-lg transition-colors"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(budget.id)}
                        className="p-2 text-red-600 hover:bg-white rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        ${budget.spent.toFixed(2)} spent
                      </span>
                      <span className="text-sm text-gray-600">
                        ${budget.limit.toFixed(2)} limit
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all ${colors.bar}`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-600">
                        {percentage.toFixed(1)}% used
                      </span>
                      <span className={`text-xs font-medium ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ${Math.abs(remaining).toFixed(2)} {remaining >= 0 ? 'left' : 'over'}
                      </span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-xs text-gray-600">Daily Average</p>
                      <p className="text-sm font-semibold text-gray-900">
                        ${(budget.spent / 30).toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Projected</p>
                      <p className="text-sm font-semibold text-gray-900">
                        ${((budget.spent / 30) * 30).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add/Edit Budget Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingBudget ? 'Edit Budget' : 'Add Budget'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Select
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            options={categories
              .filter(cat => editingBudget?.category === cat || !budgets.find(b => b.category === cat))
              .map(cat => ({ value: cat, label: cat }))}
            placeholder="Select a category"
            required
          />

          <Input
            label="Budget Limit"
            type="number"
            step="0.01"
            value={formData.limit}
            onChange={(e) => setFormData({ ...formData, limit: e.target.value })}
            placeholder="0.00"
            required
          />

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              💡 <strong>Tip:</strong> Set realistic budgets based on your spending patterns. 
              You can always adjust them later!
            </p>
          </div>

          <div className="flex space-x-3 pt-4">
            <Button type="submit" variant="primary" className="flex-1">
              {editingBudget ? 'Update Budget' : 'Add Budget'}
            </Button>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={handleCloseModal}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Budgets;
