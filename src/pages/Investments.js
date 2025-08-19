import React, { useState } from 'react';

const Investments = () => {
  const [investments, setInvestments] = useState([
    { id: 1, type: 'Stocks', name: 'AAPL', amount: 5000, returns: 12.5, date: '2023-12-01' },
    { id: 2, type: 'Mutual Funds', name: 'Vanguard 500', amount: 10000, returns: 8.2, date: '2023-11-15' }
  ]);

  const [formData, setFormData] = useState({
    type: 'Stocks',
    name: '',
    amount: '',
    date: new Date().toISOString().split('T')[0]
  });

  const investmentTypes = ['Stocks', 'Mutual Funds', 'Bonds', 'Crypto', 'Real Estate', 'Fixed Deposits'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setInvestments([...investments, {
      ...formData,
      id: Date.now(),
      returns: 0,
      amount: parseFloat(formData.amount)
    }]);
    setFormData({
      type: 'Stocks',
      name: '',
      amount: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const totalInvestments = investments.reduce((sum, inv) => sum + inv.amount, 0);
  const totalReturns = investments.reduce((sum, inv) => sum + (inv.amount * inv.returns / 100), 0);

  return (
    <div className="p-6">
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <h3 className="text-lg font-medium mb-2">Total Investments</h3>
          <p className="text-3xl font-bold">${totalInvestments.toFixed(2)}</p>
        </div>
        <div className="card bg-gradient-to-r from-green-500 to-green-600 text-white">
          <h3 className="text-lg font-medium mb-2">Total Returns</h3>
          <p className="text-3xl font-bold">${totalReturns.toFixed(2)}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Investment Portfolio</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b dark:border-gray-700">
                    <th className="text-left py-3">Type</th>
                    <th className="text-left py-3">Name</th>
                    <th className="text-right py-3">Amount</th>
                    <th className="text-right py-3">Returns (%)</th>
                    <th className="text-right py-3">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {investments.map(inv => (
                    <tr key={inv.id} className="border-b dark:border-gray-700">
                      <td className="py-3">{inv.type}</td>
                      <td className="py-3">{inv.name}</td>
                      <td className="text-right">${inv.amount.toFixed(2)}</td>
                      <td className="text-right text-green-600">{inv.returns}%</td>
                      <td className="text-right">
                        ${(inv.amount * (1 + inv.returns / 100)).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="md:col-span-1">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Add Investment</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-1">Investment Type</label>
                <select
                  className="input-field w-full"
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value})}
                  required
                >
                  {investmentTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-1">Name/Symbol</label>
                <input
                  type="text"
                  className="input-field w-full"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block mb-1">Amount</label>
                <input
                  type="number"
                  className="input-field w-full"
                  value={formData.amount}
                  onChange={e => setFormData({...formData, amount: e.target.value})}
                  min="0"
                  step="0.01"
                  required
                />
              </div>
              <div>
                <label className="block mb-1">Date</label>
                <input
                  type="date"
                  className="input-field w-full"
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  required
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Add Investment
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Investments;
