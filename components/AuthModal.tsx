import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc } from "firebase/firestore"; 


interface AuthModalProps {
  onClose: () => void;
}

const AuthModal = ({ onClose }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onClose();
    } catch (err: any) {
      setError(err.message.replace('Firebase: ', ''));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async () => {
    setError('');
    setIsLoading(true);
    try {
      // Step 1: Create the user in Firebase Authentication.
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Step 2: Update the user's profile in Firebase Auth with their name.
      await updateProfile(user, {
        displayName: fullName,
      });

      // Step 3 (Optimistic UI): Close the modal immediately.
      onClose();
      
      // Step 4 (Background): Create the user's document in Firestore.
      // This happens after the UI has already moved on.
      try {
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          displayName: fullName,
          email: user.email,
          balance: 0,
          isAdmin: false,
        });
      } catch (firestoreError: any) {
        // CRITICAL: This failure happens in the background. Log it for debugging.
        // The user will be on the "Verifying Account..." screen, which is the correct UX for this state.
        console.error("Critical Firestore Error: User's profile document could not be created in the background.", firestoreError.message);
      }
      
    } catch (authError: any) {
      // Defensive logging: Only log safe properties to prevent circular JSON errors.
      console.error("Sign-up auth error code:", authError.code);
      console.error("Sign-up auth error message:", authError.message);
      
      if (authError.code === 'auth/email-already-in-use') {
        setError('This email address is already in use. Please try logging in.');
      } else {
        setError(authError.message.replace('Firebase: ', ''));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      handleLogin();
    } else {
      handleSignUp();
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
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          aria-label="Close authentication modal"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex border-b mb-6">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 font-semibold text-center transition-colors ${isLogin ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'}`}
          >
            Login
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 font-semibold text-center transition-colors ${!isLogin ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'}`}
          >
            Sign Up
          </button>
        </div>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">{isLogin ? 'Welcome Back!' : 'Create Your Account'}</h2>
        
        <form onSubmit={handleSubmit}>
          {error && <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm">{error}</p>}
          
          {!isLogin && (
            <div className="mb-4">
              <label htmlFor="auth-fullname" className="block text-gray-700 font-bold mb-2">Full Name</label>
              <input
                type="text"
                id="auth-fullname"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
          )}

          <div className="mb-4">
            <label htmlFor="auth-email" className="block text-gray-700 font-bold mb-2">Email</label>
            <input
              type="email"
              id="auth-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="auth-password"className="block text-gray-700 font-bold mb-2">Password</label>
            <input
              type="password"
              id="auth-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>
          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-full hover:bg-green-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              isLogin ? 'Login' : 'Sign Up'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;