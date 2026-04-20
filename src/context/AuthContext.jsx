import { createContext, useContext, useEffect, useState } from 'react';
import { auth, db, isFirebaseConfigured } from '../services/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import LoadingScreen from '../components/LoadingScreen';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  async function signup(email, password) {
    if (!isFirebaseConfigured) throw new Error('Firebase is not configured.');
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, 'users', user.uid), {
      email: user.email,
      createdAt: new Date().toISOString()
    });
    return user;
  }

  function login(email, password) {
    if (!isFirebaseConfigured) throw new Error('Firebase is not configured.');
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    if (!isFirebaseConfigured) return Promise.resolve();
    return signOut(auth);
  }

  const value = {
    currentUser,
    signup,
    login,
    logout,
    isConfigured: isFirebaseConfigured,
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? <LoadingScreen /> : children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
