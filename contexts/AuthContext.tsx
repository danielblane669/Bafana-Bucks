import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { auth, db } from '../firebase';
import { User as FirebaseUser, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, DocumentData, onSnapshot, Unsubscribe } from 'firebase/firestore';

export interface UserProfile extends DocumentData {
  uid: string;
  email: string;
  displayName: string;
  balance: number;
  isAdmin: boolean;
}

// A simplified user object to avoid circular dependencies in React state
interface SimpleUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

type FirestoreStatus = 'pending' | 'connected' | 'error';

interface AuthContextType {
  currentUser: SimpleUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  isAuthModalOpen: boolean;
  firestoreStatus: FirestoreStatus;
  openAuthModal: () => void;
  closeAuthModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<SimpleUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [firestoreStatus, setFirestoreStatus] = useState<FirestoreStatus>('pending');

  useEffect(() => {
    // Proactive connection check to provide clear feedback on the UI
    const checkFirestoreConnection = async () => {
        try {
            // This is a very low-cost operation. We try to get a document that doesn't exist.
            // If it fails due to "permission-denied", it's a rules issue.
            // If it fails with a timeout, it's a connection/config issue.
            // If it succeeds (by not finding the doc), the connection is fine.
            await getDoc(doc(db, '_connection_test', '12345'));
            setFirestoreStatus('connected');
        } catch (error: any) {
            setFirestoreStatus('error');
            console.error("CRITICAL FIREBASE CONNECTION FAILURE:", error.message);
            if (error.code === 'permission-denied') {
                console.error("DIAGNOSIS: Your Firestore Security Rules are blocking access. Please update them in the Firebase Console.");
            } else {
                 console.error("DIAGNOSIS: The app cannot reach Firestore. This could be due to an incorrect Firebase config in `firebase.ts`, or the Firestore database has not been created in your project.");
            }
        }
    };
    
    checkFirestoreConnection();

    let unsubscribeFromProfile: Unsubscribe | undefined;

    const unsubscribeFromAuth = onAuthStateChanged(auth, (user: FirebaseUser | null) => {
      if (unsubscribeFromProfile) {
        unsubscribeFromProfile();
      }

      if (user) {
        const simpleUser: SimpleUser = {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
        };
        setCurrentUser(simpleUser);
        
        const userDocRef = doc(db, 'users', user.uid);
        unsubscribeFromProfile = onSnapshot(userDocRef, (docSnap) => {
          setUserProfile(docSnap.exists() ? (docSnap.data() as UserProfile) : null);
          setLoading(false);
        }, (error) => {
          console.error("Firestore Profile Listener Error:", error.message);
          setUserProfile(null);
          setLoading(false);
        });

      } else {
        setCurrentUser(null);
        setUserProfile(null);
        setLoading(false);
      }
    });

    return () => {
      unsubscribeFromAuth();
      if (unsubscribeFromProfile) {
        unsubscribeFromProfile();
      }
    };
  }, []);

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  const value = {
    currentUser,
    userProfile,
    loading,
    isAuthModalOpen,
    firestoreStatus,
    openAuthModal,
    closeAuthModal,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
