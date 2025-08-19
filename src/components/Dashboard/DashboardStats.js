import React from 'react';
import {
  BanknotesIcon, 
  WalletIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CalculatorIcon
} from '@heroicons/react/24/outline';

const DashboardStats = ({ balance, totalIncome, totalExpenses, monthlyBudget }) => {
  const savings = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? Math.min((savings / totalIncome) * 100, 100) : 0;
  const budgetUsagePercent = Math.min((totalExpenses / monthlyBudget) * 100, 100);
  const actualBudgetPercent = (totalExpenses / monthlyBudget) * 100;
  const isOverBudget = actualBudgetPercent > 100;

  const stats = [
    {
      title: 'Current Balance',
      amount: balance,
      icon: WalletIcon,
      trend: balance >= 0 ? 'positive' : 'negative',
      details: `${balance >= 0 ? '+' : '-'}₹${Math.abs(balance).toFixed(2)}`,
      bgColor: 'bg-blue-500',
    },
    {
      title: 'Monthly Income',
      amount: totalIncome,
      icon: ArrowTrendingUpIcon,
      trend: 'positive',
      details: `+₹${totalIncome.toFixed(2)}`,
      bgColor: 'bg-green-500',
    },
    {
      title: 'Monthly Expenses',
      amount: totalExpenses,
      icon: ArrowTrendingDownIcon,
      trend: 'negative',
      details: `-₹${totalExpenses.toFixed(2)}`,
      bgColor: 'bg-red-500',
    },
    {
      title: 'Total Savings',
      amount: savings,
      icon: CalculatorIcon,
      trend: savings >= 0 ? 'positive' : 'negative',
      details: `${savingsRate.toFixed(1)}% of income`,
      bgColor: 'bg-purple-500',
    },
    {
      title: 'Budget Usage',
      amount: monthlyBudget,
      icon: BanknotesIcon,
      trend: isOverBudget ? 'negative' : budgetUsagePercent > 80 ? 'warning' : 'positive',
      details: isOverBudget ? 
        `Exceeded by ${(actualBudgetPercent - 100).toFixed(1)}%` : 
        `${budgetUsagePercent.toFixed(1)}% Used`,
      bgColor: isOverBudget ? 'bg-red-500' : 
               budgetUsagePercent > 80 ? 'bg-yellow-500' : 'bg-green-500',
      progress: budgetUsagePercent
    },
    {
      title: 'Salary Utilization',
      amount: totalExpenses,
      icon: CalculatorIcon,
      trend: totalIncome > 0 ? (totalExpenses > totalIncome ? 'negative' : 'positive') : 'neutral',
      details: totalIncome > 0 ? 
        `${Math.min((totalExpenses / totalIncome) * 100, 100).toFixed(1)}% of Income` :
        'No income recorded',
      bgColor: totalExpenses > totalIncome ? 'bg-red-500' : 'bg-green-500',
      progress: Math.min((totalExpenses / totalIncome) * 100, 100)
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {stats.map((stat) => (
        <div key={stat.title} className="relative overflow-hidden rounded-lg bg-white dark:bg-gray-800 p-4 shadow transition-all hover:shadow-lg">
          <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 ${stat.bgColor}`} />
          <div className="relative z-10">
            <div className="flex items-center">
              <stat.icon className={`h-6 w-6 ${stat.bgColor} bg-opacity-20 rounded-full p-1`} />
              <p className="ml-2 text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
            </div>
            <h3 className={`mt-4 text-2xl font-semibold truncate ${
              stat.trend === 'positive' ? 'text-green-600 dark:text-green-400' :
              stat.trend === 'negative' ? 'text-red-600 dark:text-red-400' :
              'text-gray-500 dark:text-gray-400'
            }`}>
              {stat.details}
            </h3>
            {stat.progress && (
              <div className="mt-3 w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${stat.bgColor} transition-all duration-500`}
                  style={{ width: `${stat.progress}%` }}
                />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
