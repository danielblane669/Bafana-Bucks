import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import Header from './components/Header';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

function AppContent() {
  const { currentUser, userProfile, isAuthModalOpen, closeAuthModal, firestoreStatus } = useAuth();

  const renderContent = () => {
    // The highest priority is to show a connection error if one exists.
    if (firestoreStatus === 'error') {
      return (
        <div className="container mx-auto px-6 py-12 text-center">
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4" role="alert">
              <p className="font-bold text-xl">Critical Connection Error</p>
              <p className="mt-2">The application failed to connect to the database.</p>
              <p className="mt-4 text-sm">This is not a bug in the app itself, but an issue with the Firebase project configuration. Please follow these steps:</p>
              <ul className="list-disc list-inside text-left mt-2 text-sm">
                <li>Go to your Firebase Console and ensure you have clicked "Create Database" in the Firestore section.</li>
                <li>Check that your Firestore Security Rules allow read/write access.</li>
                <li>Verify that the configuration in `firebase.ts` exactly matches your project's settings.</li>
              </ul>
            </div>
        </div>
      );
    }
    
    // Show a loading state while the connection is being checked.
    if (firestoreStatus === 'pending') {
        return (
             <div className="container mx-auto px-6 py-12 text-center">
                 <h1 className="text-2xl font-bold">Connecting to Bafana Bucks...</h1>
             </div>
        )
    }

    if (currentUser) {
      if (userProfile) {
        return userProfile.isAdmin ? <AdminDashboard /> : <Dashboard />;
      }
      return (
        <div className="container mx-auto px-6 py-12 text-center">
          <h1 className="text-2xl font-bold">Verifying Your Account...</h1>
          <p className="mt-4 text-gray-600">
            Finalizing your setup. If you are stuck on this screen, it may mean we couldn't load your profile.
            Please try refreshing the page or contact support if the problem persists.
          </p>
        </div>
      );
    }
    
    return <LandingPage />;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
      {isAuthModalOpen && <AuthModal onClose={closeAuthModal} />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
