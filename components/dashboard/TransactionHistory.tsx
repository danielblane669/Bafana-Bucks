import React from 'react';

const mockTransactions = [
  { id: 1, type: 'Deposit', amount: 100.00, date: '2023-10-26', status: 'Completed' },
  { id: 2, type: 'Win', amount: 50.00, date: '2023-10-25', status: 'Completed' },
  { id: 3, type: 'Withdrawal', amount: -75.00, date: '2023-10-24', status: 'Pending' },
  { id: 4, type: 'Deposit', amount: 200.00, date: '2023-10-22', status: 'Completed' },
  { id: 5, type: 'Loss', amount: -20.00, date: '2023-10-21', status: 'Completed' },
];

const TransactionHistory = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Transaction History</h3>
      {/* For mobile: render as cards */}
      <div className="md:hidden">
        <div className="space-y-4">
          {mockTransactions.map((tx) => (
            <div key={tx.id} className="p-4 border rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-gray-800">{tx.type}</p>
                  <p className="text-sm text-gray-500">{tx.date}</p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    R {tx.amount.toFixed(2)}
                  </p>
                  <span className={`mt-1 px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      tx.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                    {tx.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* For desktop: render as a table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {mockTransactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{tx.type}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{tx.date}</td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold text-right ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  R {tx.amount.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                   <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                     tx.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                   }`}>
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionHistory;