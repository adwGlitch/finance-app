import { createContext, useContext, useEffect, useState } from 'react';
import { db } from '../services/firebase';
import { collection, query, where, onSnapshot, addDoc, deleteDoc, doc, setDoc, getDoc } from 'firebase/firestore';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export function DataProvider({ children }) {
  const { currentUser, isConfigured } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [budget, setBudget] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser || !isConfigured) {
      setLoading(false);
      return;
    }

    // Real-time transactions listener
    const q = query(
      collection(db, 'transactions'),
      where('userId', '==', currentUser.uid)
    );

    const unsubscribeTransactions = onSnapshot(q, (snapshot) => {
      const transData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      transData.sort((a, b) => new Date(b.date) - new Date(a.date));
      setTransactions(transData);
    });

    // Load budget
    const budgetRef = doc(db, 'budgets', currentUser.uid);
    getDoc(budgetRef).then((docSnap) => {
      if (docSnap.exists()) {
        setBudget(docSnap.data().monthlyLimit);
      }
      setLoading(false);
    });

    return () => {
      unsubscribeTransactions();
    };
  }, [currentUser, isConfigured]);

  async function addTransaction(transaction) {
    const newTrans = {
      ...transaction,
      userId: currentUser.uid,
      amount: parseFloat(transaction.amount),
      createdAt: new Date().toISOString(),
    };
    await addDoc(collection(db, 'transactions'), newTrans);
  }

  async function deleteTransaction(id) {
    await deleteDoc(doc(db, 'transactions', id));
  }

  async function updateBudget(limit) {
    const numLimit = parseFloat(limit);
    await setDoc(doc(db, 'budgets', currentUser.uid), {
      userId: currentUser.uid,
      monthlyLimit: numLimit,
      updatedAt: new Date().toISOString(),
    });
    setBudget(numLimit);
  }

  const value = {
    transactions,
    budget,
    addTransaction,
    deleteTransaction,
    updateBudget,
    loading,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}
