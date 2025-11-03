import React, { useState, useMemo } from 'react';
import { useBudget } from '../context/BudgetContext';
import { 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  LineChart, 
  Line,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { TrendingUp, TrendingDown, Calendar, DollarSign } from 'lucide-react';
import Card from '../components/ui/Card';
import Select from '../components/ui/Select';

const Reports = () => {
  const { transactions, getCategoryExpenses, getStats } = useBudget();
  const [timeRange, setTimeRange] = useState('30');
  const stats = getStats();

  const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#6366f1', '#14b8a6'];

  // Filter transactions by time range
  const filteredTransactions = useMemo(() => {
    const days = parseInt(timeRange);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return transactions.filter(t => new Date(t.date) >= cutoffDate);
  }, [transactions, timeRange]);

  // Category breakdown for pie chart
  const categoryData = useMemo(() => {
    const categoryMap = {};
    
    filteredTransactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        if (categoryMap[t.category]) {
          categoryMap[t.category] += t.amount;
        } else {
          categoryMap[t.category] = t.amount;
        }
      });
    
    return Object.entries(categoryMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  // Income vs Expenses over time
  const timeSeriesData = useMemo(() => {
    const dataMap = {};
    
    filteredTransactions.forEach(t => {
      const date = t.date;
      if (!dataMap[date]) {
        dataMap[date] = { date, income: 0, expenses: 0 };
      }
      
      if (t.type === 'income') {
        dataMap[date].income += t.amount;
      } else {
        dataMap[date].expenses += t.amount;
      }
    });
    
    return Object.values(dataMap).sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [filteredTransactions]);

  // Top spending categories
  const topCategories = useMemo(() => {
    return categoryData.slice(0, 5);
  }, [categoryData]);

  // Calculate period stats
  const periodStats = useMemo(() => {
    const income = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    return {
      income,
      expenses,
      balance: income - expenses,
      savingsRate: income > 0 ? ((income - expenses) / income) * 100 : 0,
    };
  }, [filteredTransactions]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-900">{payload[0].name}</p>
          <p className="text-sm text-gray-600">
            ${payload[0].value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1">Visualize your spending patterns</p>
        </div>
        
        <Select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          options={[
            { value: '7', label: 'Last 7 days' },
            { value: '30', label: 'Last 30 days' },
            { value: '90', label: 'Last 90 days' },
            { value: '365', label: 'Last year' },
          ]}
          className="w-full sm:w-48"
        />
      </div>

      {/* Period Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Period Income</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                ${periodStats.income.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="text-green-600" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Period Expenses</p>
              <p className="text-2xl font-bold text-red-600 mt-1">
                ${periodStats.expenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <TrendingDown className="text-red-600" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Net Balance</p>
              <p className={`text-2xl font-bold mt-1 ${periodStats.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${Math.abs(periodStats.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className={`p-3 rounded-lg ${periodStats.balance >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
              <DollarSign className={periodStats.balance >= 0 ? 'text-green-600' : 'text-red-600'} size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Savings Rate</p>
              <p className="text-2xl font-bold text-primary-600 mt-1">
                {periodStats.savingsRate.toFixed(1)}%
              </p>
            </div>
            <div className="p-3 bg-primary-100 rounded-lg">
              <Calendar className="text-primary-600" size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending by Category - Pie Chart */}
        <Card title="Spending by Category">
          {categoryData.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No expense data available</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Card>

        {/* Top Spending Categories - Bar Chart */}
        <Card title="Top Spending Categories">
          {topCategories.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No expense data available</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCategories}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>

      {/* Income vs Expenses Over Time */}
      <Card title="Income vs Expenses Over Time">
        {timeSeriesData.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No transaction data available</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis />
              <Tooltip 
                labelFormatter={(date) => new Date(date).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
                formatter={(value) => `$${value.toFixed(2)}`}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="income" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={{ fill: '#10b981', r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="expenses" 
                stroke="#ef4444" 
                strokeWidth={2}
                dot={{ fill: '#ef4444', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </Card>

      {/* Insights */}
      <Card title="Financial Insights">
        <div className="space-y-4">
          {categoryData.length > 0 && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-medium text-blue-900">
                📊 Your top spending category is <strong>{categoryData[0].name}</strong> with $
                {categoryData[0].value.toFixed(2)} spent in the last {timeRange} days.
              </p>
            </div>
          )}
          
          {periodStats.savingsRate > 20 && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm font-medium text-green-900">
                🎉 Great job! You're saving {periodStats.savingsRate.toFixed(1)}% of your income.
              </p>
            </div>
          )}
          
          {periodStats.savingsRate < 0 && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm font-medium text-red-900">
                ⚠️ You're spending more than you earn. Consider reviewing your budgets and cutting unnecessary expenses.
              </p>
            </div>
          )}
          
          {periodStats.expenses > 0 && (
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <p className="text-sm font-medium text-purple-900">
                💡 Your average daily spending is $
                {(periodStats.expenses / parseInt(timeRange)).toFixed(2)} over the last {timeRange} days.
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Reports;
