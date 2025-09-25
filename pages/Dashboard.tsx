import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import BalanceCard from '../components/dashboard/BalanceCard';
import TransactionHistory from '../components/dashboard/TransactionHistory';
import WithdrawalModal from '../components/dashboard/WithdrawalModal';

const Dashboard = () => {
  const { userProfile } = useAuth();
  const [isWithdrawalModalOpen, setIsWithdrawalModalOpen] = useState(false);
  
  // The user's balance is now sourced from the userProfile object from Firestore
  const balance = userProfile?.balance ?? 0;

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Welcome, {userProfile?.displayName || 'Player'}!
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Here's an overview of your Bafana Bucks account.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <BalanceCard balance={balance} onWithdrawClick={() => setIsWithdrawalModalOpen(true)} />
          </div>
          <div className="md:col-span-2">
            {/* Other cards or info can go here */}
            <div className="bg-white p-6 rounded-lg shadow-md h-full flex flex-col justify-center">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Competitions</h3>
              <p className="text-gray-600">New competitions are coming soon. Stay tuned!</p>
            </div>
          </div>
        </div>

        <TransactionHistory />

        {isWithdrawalModalOpen && (
          <WithdrawalModal 
            balance={balance}
            onClose={() => setIsWithdrawalModalOpen(false)} 
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;