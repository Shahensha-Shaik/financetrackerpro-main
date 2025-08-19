import React, { useState } from 'react';
import './TransactionList.css';

const TransactionList = ({ transactions, filter, sortBy, onDelete, onEdit }) => {
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  const filteredTransactions = transactions.filter(t => {
    if (filter === 'all') return true;
    return t.type === filter;
  });

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.date) - new Date(a.date);
      case 'amount':
        return b.amount - a.amount;
      case 'category':
        return a.category.localeCompare(b.category);
      default:
        return 0;
    }
  });

  const handleEditClick = (transaction) => {
    setEditingId(transaction.id);
    setEditFormData(transaction);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    onEdit(editFormData);
    setEditingId(null);
  };

  return (
    <div className="transactions-list">
      {sortedTransactions.map(transaction => (
        <div key={transaction.id} className={`transaction-item ${transaction.type}`}>
          {editingId === transaction.id ? (
            <form onSubmit={handleEditSubmit} className="edit-form">
              <input
                type="text"
                value={editFormData.description}
                onChange={e => setEditFormData({...editFormData, description: e.target.value})}
                required
              />
              <input
                type="number"
                value={editFormData.amount}
                onChange={e => setEditFormData({...editFormData, amount: parseFloat(e.target.value)})}
                required
                min="0"
                step="0.01"
              />
              <select
                value={editFormData.category}
                onChange={e => setEditFormData({...editFormData, category: e.target.value})}
                required
              >
                <option value="food">Food</option>
                <option value="transport">Transport</option>
                <option value="utilities">Utilities</option>
                <option value="entertainment">Entertainment</option>
                <option value="salary">Salary</option>
              </select>
              <div className="edit-actions">
                <button type="submit">Save</button>
                <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <div className="transaction-info">
                <h3 className="text-gray-900 dark:text-gray-100">{transaction.description}</h3>
                <p className="text-gray-600 dark:text-gray-400">{transaction.category}</p>
                <small className="text-gray-500 dark:text-gray-500">{new Date(transaction.date).toLocaleDateString()}</small>
              </div>
              <div className="transaction-amount">
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  {transaction.type === 'income' ? '+' : '-'}${transaction.amount}
                </span>
                <div className="transaction-actions">
                  <button onClick={() => handleEditClick(transaction)}>Edit</button>
                  <button onClick={() => onDelete(transaction.id)}>Delete</button>
                </div>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default TransactionList;
