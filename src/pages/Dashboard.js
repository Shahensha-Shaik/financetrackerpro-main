import React, { useState, useEffect, Suspense } from 'react';
import { useAuth } from '../context/AuthContext';
import TransactionForm from '../components/Transactions/TransactionForm';
import TransactionList from '../components/Transactions/TransactionList';
import DashboardStats from '../components/Dashboard/DashboardStats';
import ExpenseChart from '../components/Charts/ExpenseChart';
import './Dashboard.css';
import { 
  ArrowTrendingUpIcon, 
  ExclamationTriangleIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

const ErrorBoundary = ({ children }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = (error) => {
      console.error('Dashboard Error:', error);
      setHasError(true);
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (hasError) {
    return (
      <div className="text-center p-6">
        <h2 className="text-xl font-semibold text-red-600">Something went wrong</h2>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Refresh Page
        </button>
      </div>
    );
  }

  return children;
};

const Dashboard = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [monthlyBudget, setMonthlyBudget] = useState(2000);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [newBudget, setNewBudget] = useState(monthlyBudget);
  const [formType, setFormType] = useState('expense');

  const handleAddTransaction = (transaction) => {
    setTransactions([...transactions, { ...transaction, id: Date.now() }]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handleEditTransaction = (updatedTransaction) => {
    setTransactions(transactions.map(t => 
      t.id === updatedTransaction.id ? updatedTransaction : t
    ));
  };

  const handleBudgetSubmit = (e) => {
    e.preventDefault();
    setMonthlyBudget(parseFloat(newBudget));
    setShowBudgetModal(false);
  };

  const handleQuickAddIncome = () => {
    setFormType('income');
  };

  const stats = {
    totalIncome: transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),
    totalExpenses: transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),
  };

  const balance = stats.totalIncome - stats.totalExpenses;

  const getInsights = () => {
    const highestExpense = transactions
      .filter(t => t.type === 'expense')
      .sort((a, b) => b.amount - a.amount)[0];
    
    const thisMonth = new Date().getMonth();
    const monthlyExpenses = transactions
      .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === thisMonth)
      .reduce((sum, t) => sum + t.amount, 0);

    const budgetUsagePercent = Math.min((monthlyExpenses / monthlyBudget) * 100, 100);
    const isOverBudget = (monthlyExpenses / monthlyBudget) * 100 > 100;

    return {
      highestExpense,
      monthlyExpenses,
      budgetStatus: budgetUsagePercent,
      isOverBudget
    };
  };

  const insights = getInsights();

  return (
    <ErrorBoundary>
      <div className="dashboard space-y-6">
        <div className="welcome-section card flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold">Welcome back, {user?.name || 'User'}! 👋</h1>
            <p className="text-gray-600 dark:text-gray-400">Here's your financial overview</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <DashboardStats
              balance={balance}
              totalIncome={stats.totalIncome}
              totalExpenses={stats.totalExpenses}
              monthlyBudget={monthlyBudget}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h2 className="text-lg font-semibold mb-4 flex items-center justify-between">
                  <span>Quick Actions</span>
                  {showBudgetModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-96">
                        <h3 className="text-lg font-semibold mb-4">Set Monthly Budget</h3>
                        <form onSubmit={handleBudgetSubmit}>
                          <input
                            type="number"
                            className="input-field w-full mb-4"
                            value={newBudget}
                            onChange={(e) => setNewBudget(e.target.value)}
                            min="0"
                            step="0.01"
                            required
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              className="px-4 py-2 text-gray-600 hover:text-gray-800"
                              onClick={() => setShowBudgetModal(false)}
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                              Save
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                </h2>
                <div className="space-y-3">
                  <button 
                    onClick={handleQuickAddIncome}
                    className="w-full btn-primary bg-green-600 hover:bg-green-700 flex items-center justify-center gap-2"
                  >
                    <ArrowTrendingUpIcon className="h-5 w-5" />
                    Add New Income
                  </button>
                  <button 
                    onClick={() => setShowBudgetModal(true)}
                    className="w-full btn-primary bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2"
                  >
                    <SparklesIcon className="h-5 w-5" />
                    Set Budget Goal
                  </button>
                </div>

                {insights.budgetStatus > 80 && (
                  <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <div className="flex items-start gap-3">
                      <ExclamationTriangleIcon className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-red-800 dark:text-red-400">
                          {insights.isOverBudget ? 'Budget Exceeded!' : 'Budget Alert'}
                        </p>
                        <p className="text-sm text-red-600 dark:text-red-300">
                          {insights.isOverBudget ? 
                            'You have exceeded your monthly budget' : 
                            `You've used ${insights.budgetStatus.toFixed(1)}% of your monthly budget`}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 w-full h-2 bg-red-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-500 transition-all duration-500"
                        style={{ width: `${insights.budgetStatus}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="card">
                <h2 className="text-lg font-semibold mb-4">Financial Insights</h2>
                {insights.budgetStatus > 80 && (
                  <div className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg mb-3">
                    <ExclamationTriangleIcon className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-800 dark:text-red-400">
                        {insights.isOverBudget ? 'Budget Exceeded!' : 'Budget Alert'}
                      </p>
                      <p className="text-sm text-red-600 dark:text-red-300">
                        {insights.isOverBudget ? 
                          'You have exceeded your monthly budget' : 
                          `You've used ${insights.budgetStatus.toFixed(1)}% of your monthly budget`}
                      </p>
                    </div>
                  </div>
                )}
                {/* Add more insights here */}
              </div>
            </div>

            <div className="card">
              <Suspense fallback={<div>Loading charts...</div>}>
                <ExpenseChart transactions={transactions} />
              </Suspense>
            </div>
          </div>

          <div className="lg:col-span-1">
            <TransactionForm 
              onSubmit={handleAddTransaction}
              initialType={formType}
            />
            
            <div className="mt-6 card">
              <h2 className="text-lg font-semibold mb-4">Saving Tips</h2>
              <div className="space-y-4 text-sm">
                {insights.highestExpense && (
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="font-medium text-blue-900 dark:text-blue-300">
                      Highest Expense Category
                    </p>
                    <p className="text-blue-600 dark:text-blue-400">
                      Consider reducing spending on {insights.highestExpense.category}
                    </p>
                  </div>
                )}
                {/* Add more tips */}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Recent Transactions</h2>
                <div className="flex gap-4">
                  <select 
                    className="input-field text-sm"
                    value={filter} 
                    onChange={(e) => setFilter(e.target.value)}
                  >
                    <option value="all">All Transactions</option>
                    <option value="income">Income Only</option>
                    <option value="expense">Expenses Only</option>
                  </select>
                  <select 
                    className="input-field text-sm"
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="date">Sort by Date</option>
                    <option value="amount">Sort by Amount</option>
                    <option value="category">Sort by Category</option>
                  </select>
                </div>
              </div>

              <TransactionList
                transactions={transactions}
                filter={filter}
                sortBy={sortBy}
                onDelete={handleDeleteTransaction}
                onEdit={handleEditTransaction}
              />
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default Dashboard;
