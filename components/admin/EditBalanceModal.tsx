import React, { useState } from 'react';
import { db } from '../../firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { UserProfile } from '../../contexts/AuthContext';

interface EditBalanceModalProps {
  user: UserProfile;
  onClose: () => void;
}

const EditBalanceModal = ({ user, onClose }: EditBalanceModalProps) => {
  const [amount, setAmount] = useState(user.balance.toString());
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpdateBalance = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    const newBalance = parseFloat(amount);

    if (isNaN(newBalance) || newBalance < 0) {
      setError('Please enter a valid, non-negative balance.');
      setIsLoading(false);
      return;
    }

    try {
      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, {
        balance: newBalance,
      });
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      console.error(err);
      setError('Failed to update balance. Please try again.');
    } finally {
      setIsLoading(false);
    }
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
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 disabled:opacity-50"
          aria-label="Close modal"
          disabled={isLoading}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Edit Balance</h2>
        <p className="text-center text-gray-600 mb-6 font-semibold">{user.displayName}</p>

        {success ? (
           <div className="text-center p-4 bg-green-100 text-green-800 rounded-lg">
            <h3 className="font-bold text-lg">Success!</h3>
            <p>Balance updated for {user.displayName}.</p>
          </div>
        ) : (
          <form onSubmit={handleUpdateBalance}>
            {error && <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm">{error}</p>}
            
            <div className="mb-4">
              <label htmlFor="balance-amount" className="block text-gray-700 font-bold mb-2">New Balance (R)</label>
              <input
                type="number"
                id="balance-amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="0.00"
                step="0.01"
                min="0"
                required
              />
            </div>
            
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-full hover:bg-green-700 transition-all duration-300 flex items-center justify-center disabled:opacity-75"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                'Update Balance'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditBalanceModal;
