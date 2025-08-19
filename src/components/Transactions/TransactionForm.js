import React, { useState } from 'react';
import './TransactionForm.css';

const TransactionForm = ({ onSubmit, initialType = 'expense' }) => {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: initialType,
    category: '',
    date: new Date().toISOString().split('T')[0]
  });

  const categories = {
    income: ['Salary', 'Freelance', 'Investments', 'Business', 'Other Income'],
    expense: ['Food', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Healthcare', 'Education']
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount),
      id: Date.now()
    });
    setFormData({ description: '', amount: '', type: 'income', category: '', date: new Date().toISOString().split('T')[0] });
  };

  return (
    <div className="transaction-form card">
      <h2 className="text-xl font-semibold mb-4">Record Transaction</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-4 mb-4">
          <button
            type="button"
            className={`flex-1 py-2 px-4 rounded-lg ${
              formData.type === 'income' 
                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100' 
                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
            }`}
            onClick={() => setFormData({...formData, type: 'income', category: ''})}
          >
            Income
          </button>
          <button
            type="button"
            className={`flex-1 py-2 px-4 rounded-lg ${
              formData.type === 'expense'
                ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'
                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
            }`}
            onClick={() => setFormData({...formData, type: 'expense', category: ''})}
          >
            Expense
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Description"
            className="input-field col-span-2"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            required
          />
          
          <input
            type="number"
            placeholder="Amount"
            className="input-field"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
            required
            min="0"
            step="0.01"
          />

          <input
            type="date"
            className="input-field"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
            required
          />

          <select
            className="input-field col-span-2"
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            required
          >
            <option value="">Select Category</option>
            {categories[formData.type].map(category => (
              <option key={category} value={category.toLowerCase()}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className={`w-full btn-primary ${
            formData.type === 'income' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          Add {formData.type === 'income' ? 'Income' : 'Expense'}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
