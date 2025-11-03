import React from 'react';
import { Link } from 'react-router-dom';
import { useBudget } from '../context/BudgetContext';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ArrowUpRight,
  ArrowDownRight,
  Plus
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Dashboard = () => {
  const { transactions, budgets, getStats } = useBudget();
  const stats = getStats();

  // Get recent transactions (last 5)
  const recentTransactions = transactions.slice(0, 5);

  // Calculate budget progress
  const budgetProgress = budgets.map(budget => ({
    ...budget,
    percentage: (budget.spent / budget.limit) * 100,
  }));

  const StatCard = ({ title, value, change, isPositive, icon: Icon }) => (
    <Card className="hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-600 font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          {change && (
            <div className={`flex items-center mt-2 text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? <TrendingUp size={16} className="mr-1" /> : <TrendingDown size={16} className="mr-1" />}
              <span className="font-medium">{change}</span>
              <span className="text-gray-500 ml-1">vs last month</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl ${isPositive ? 'bg-green-100' : 'bg-primary-100'}`}>
          <Icon className={isPositive ? 'text-green-600' : 'text-primary-600'} size={24} />
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of your financial status</p>
        </div>
        <Link to="/transactions">
          <Button variant="primary" icon={Plus}>
            Add Transaction
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Balance"
          value={stats.balance}
          change="+12.5%"
          isPositive={stats.balance >= 0}
          icon={DollarSign}
        />
        <StatCard
          title="Total Income"
          value={stats.income}
          change="+8.2%"
          isPositive={true}
          icon={ArrowUpRight}
        />
        <StatCard
          title="Total Expenses"
          value={stats.expenses}
          change="-3.1%"
          isPositive={false}
          icon={ArrowDownRight}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card 
          title="Recent Transactions" 
          action={
            <Link to="/transactions" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View All
            </Link>
          }
        >
          {recentTransactions.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No transactions yet</p>
              <Link to="/transactions">
                <Button variant="outline" className="mt-4" size="sm">
                  Add Your First Transaction
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div 
                  key={transaction.id} 
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center font-semibold
                      ${transaction.type === 'income' 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-red-100 text-red-600'
                      }
                    `}>
                      {transaction.type === 'income' ? '+' : '-'}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.description}</p>
                      <p className="text-sm text-gray-500">
                        {transaction.category} • {new Date(transaction.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className={`
                    font-semibold
                    ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}
                  `}>
                    {transaction.type === 'income' ? '+' : '-'}$
                    {transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Budget Overview */}
        <Card 
          title="Budget Overview" 
          action={
            <Link to="/budgets" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              Manage Budgets
            </Link>
          }
        >
          {budgetProgress.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No budgets set</p>
              <Link to="/budgets">
                <Button variant="outline" className="mt-4" size="sm">
                  Create Your First Budget
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {budgetProgress.slice(0, 4).map((budget) => (
                <div key={budget.id}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{budget.category}</span>
                    <span className="text-sm text-gray-600">
                      ${budget.spent.toFixed(2)} / ${budget.limit.toFixed(2)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full transition-all ${
                        budget.percentage > 90 
                          ? 'bg-red-500' 
                          : budget.percentage > 70 
                          ? 'bg-yellow-500' 
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {budget.percentage.toFixed(0)}% used
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm text-gray-600">This Month</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {transactions.filter(t => {
              const transactionDate = new Date(t.date);
              const now = new Date();
              return transactionDate.getMonth() === now.getMonth() && 
                     transactionDate.getFullYear() === now.getFullYear();
            }).length}
          </p>
          <p className="text-xs text-gray-500 mt-1">Transactions</p>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm text-gray-600">Active Budgets</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{budgets.length}</p>
          <p className="text-xs text-gray-500 mt-1">Categories</p>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm text-gray-600">Avg. Daily</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            ${(stats.expenses / 30).toFixed(0)}
          </p>
          <p className="text-xs text-gray-500 mt-1">Spending</p>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm text-gray-600">Savings Rate</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {stats.income > 0 ? ((1 - stats.expenses / stats.income) * 100).toFixed(0) : 0}%
          </p>
          <p className="text-xs text-gray-500 mt-1">Of Income</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
