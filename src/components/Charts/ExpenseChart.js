import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseChart = ({ transactions }) => {
  // Calculate expenses without state
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const sortedCategories = Object.entries(expensesByCategory)
    .sort(([,a], [,b]) => b - a);

  const data = {
    labels: sortedCategories.map(([category]) => category),
    datasets: [{
      data: sortedCategories.map(([,amount]) => amount),
      backgroundColor: [
        '#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'
      ],
      borderWidth: 0,
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          usePointStyle: true,
          padding: 20,
          color: 'rgb(156, 163, 175)'
        }
      }
    }
  };

  if (sortedCategories.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm h-[400px] flex items-center justify-center">
        <p className="text-gray-500">No expense data to display</p>
      </div>
    );
  }

  const highestExpense = transactions
    .filter(t => t.type === 'expense')
    .sort((a, b) => b.amount - a.amount)[0];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-lg font-semibold">Expense Breakdown</h2>
          <p className="text-sm text-gray-500">Category-wise spending analysis</p>
        </div>
        {highestExpense && (
          <div className="flex items-start bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
            <ExclamationTriangleIcon className="h-5 w-5 text-red-500 mr-2" />
            <div className="text-sm">
              <p className="font-medium text-red-800 dark:text-red-400">Highest Expense</p>
              <p className="text-red-600 dark:text-red-300">
                {highestExpense.category}: ${highestExpense.amount.toFixed(2)}
              </p>
            </div>
          </div>
        )}
      </div>
      
      <div className="h-[300px] relative">
        <Pie data={data} options={options} />
      </div>

      <div className="mt-6 space-y-2">
        <h3 className="text-sm font-medium">Spending Insights:</h3>
        {data.labels.map((category, index) => (
          <div key={category} className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">{category}</span>
            <span className={`font-medium ${
              index === 0 ? 'text-red-600 dark:text-red-400' : 
              'text-gray-900 dark:text-gray-200'
            }`}>
              ${data.datasets[0].data[index].toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseChart;
