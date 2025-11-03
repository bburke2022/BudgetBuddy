import React, { createContext, useContext, useState, useEffect } from 'react';

const BudgetContext = createContext();

export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
};

export const BudgetProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    const savedBudgets = localStorage.getItem('budgets');
    
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    } else {
      // Add some sample data for demo
      const sampleTransactions = [
        {
          id: '1',
          description: 'Grocery Shopping',
          amount: 125.50,
          category: 'Food & Dining',
          type: 'expense',
          date: new Date().toISOString().split('T')[0],
        },
        {
          id: '2',
          description: 'Monthly Salary',
          amount: 3500.00,
          category: 'Income',
          type: 'income',
          date: new Date().toISOString().split('T')[0],
        },
        {
          id: '3',
          description: 'Electric Bill',
          amount: 89.99,
          category: 'Utilities',
          type: 'expense',
          date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
        },
        {
          id: '4',
          description: 'Coffee Shop',
          amount: 12.50,
          category: 'Food & Dining',
          type: 'expense',
          date: new Date(Date.now() - 172800000).toISOString().split('T')[0],
        },
      ];
      setTransactions(sampleTransactions);
    }
    
    if (savedBudgets) {
      setBudgets(JSON.parse(savedBudgets));
    } else {
      // Add sample budgets
      const sampleBudgets = [
        { id: '1', category: 'Food & Dining', limit: 500, spent: 138 },
        { id: '2', category: 'Transportation', limit: 200, spent: 45 },
        { id: '3', category: 'Entertainment', limit: 150, spent: 0 },
        { id: '4', category: 'Utilities', limit: 300, spent: 89.99 },
      ];
      setBudgets(sampleBudgets);
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (transactions.length > 0) {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    }
  }, [transactions]);

  useEffect(() => {
    if (budgets.length > 0) {
      localStorage.setItem('budgets', JSON.stringify(budgets));
    }
  }, [budgets]);

  // Transaction functions
  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions([newTransaction, ...transactions]);
    
    // Update budget spent amount if it's an expense
    if (transaction.type === 'expense') {
      updateBudgetSpent(transaction.category, transaction.amount);
    }
  };

  const updateTransaction = (id, updatedTransaction) => {
    setTransactions(transactions.map(t => 
      t.id === id ? { ...t, ...updatedTransaction } : t
    ));
  };

  const deleteTransaction = (id) => {
    const transaction = transactions.find(t => t.id === id);
    setTransactions(transactions.filter(t => t.id !== id));
    
    // Update budget spent amount if it was an expense
    if (transaction && transaction.type === 'expense') {
      updateBudgetSpent(transaction.category, -transaction.amount);
    }
  };

  // Budget functions
  const addBudget = (budget) => {
    const newBudget = {
      ...budget,
      id: Date.now().toString(),
      spent: 0,
    };
    setBudgets([...budgets, newBudget]);
  };

  const updateBudget = (id, updatedBudget) => {
    setBudgets(budgets.map(b => 
      b.id === id ? { ...b, ...updatedBudget } : b
    ));
  };

  const deleteBudget = (id) => {
    setBudgets(budgets.filter(b => b.id !== id));
  };

  const updateBudgetSpent = (category, amount) => {
    setBudgets(budgets.map(b => 
      b.category === category 
        ? { ...b, spent: Math.max(0, b.spent + amount) }
        : b
    ));
  };

  // Calculate statistics
  const getStats = () => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const balance = income - expenses;
    
    return { income, expenses, balance };
  };

  const getCategoryExpenses = () => {
    const categoryMap = {};
    
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        if (categoryMap[t.category]) {
          categoryMap[t.category] += t.amount;
        } else {
          categoryMap[t.category] = t.amount;
        }
      });
    
    return Object.entries(categoryMap).map(([category, amount]) => ({
      category,
      amount,
    }));
  };

  const value = {
    transactions,
    budgets,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addBudget,
    updateBudget,
    deleteBudget,
    getStats,
    getCategoryExpenses,
  };

  return (
    <BudgetContext.Provider value={value}>
      {children}
    </BudgetContext.Provider>
  );
};
