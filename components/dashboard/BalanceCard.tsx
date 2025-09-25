import React from 'react';

interface BalanceCardProps {
  balance: number;
  onWithdrawClick: () => void;
}

const BalanceCard = ({ balance, onWithdrawClick }: BalanceCardProps) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-500">Your Balance</h3>
      <p className="text-3xl sm:text-4xl font-bold text-gray-800 my-2">
        R {balance.toFixed(2)}
      </p>
      <button
        onClick={onWithdrawClick}
        className="mt-4 w-full bg-green-600 text-white font-bold py-3 px-4 rounded-full hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
      >
        Withdraw Funds
      </button>
    </div>
  );
};

export default BalanceCard;