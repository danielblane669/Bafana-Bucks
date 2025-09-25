import React, { useState } from 'react';

interface WithdrawalModalProps {
  onClose: () => void;
  balance: number;
}

const WithdrawalModal = ({ onClose, balance }: WithdrawalModalProps) => {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const withdrawalAmount = parseFloat(amount);

    if (isNaN(withdrawalAmount) || withdrawalAmount <= 0) {
      setError('Please enter a valid amount.');
      return;
    }
    if (withdrawalAmount > balance) {
      setError('Withdrawal amount cannot exceed your balance.');
      return;
    }

    // Simulate API call
    console.log(`Withdrawing R ${withdrawalAmount}`);
    setSuccess(true);
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      aria-modal="true"
      role="dialog"
    >
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md m-4 relative">
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          aria-label="Close withdrawal modal"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Withdraw Funds</h2>

        {success ? (
          <div className="text-center p-4 bg-green-100 text-green-800 rounded-lg">
            <h3 className="font-bold text-lg">Success!</h3>
            <p>Your withdrawal request has been submitted.</p>
          </div>
        ) : (
          <form onSubmit={handleWithdraw}>
            {error && <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm">{error}</p>}
            <p className="text-center text-gray-600 mb-4">Current Balance: <span className="font-bold">R {balance.toFixed(2)}</span></p>
            <div className="mb-4">
              <label htmlFor="withdraw-amount" className="block text-gray-700 font-bold mb-2">Amount (R)</label>
              <input
                type="number"
                id="withdraw-amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="0.00"
                step="0.01"
                min="0"
                required
              />
            </div>
            {/* Can add bank details fields here in a real app */}
            <button 
              type="submit"
              className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-full hover:bg-green-700 transition-all duration-300"
            >
              Confirm Withdrawal
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default WithdrawalModal;
