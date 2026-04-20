import { useState, useEffect } from 'react';
import { Users, Activity, ShieldAlert, LogOut, IndianRupee, ArrowUpRight, ArrowDownRight, ChevronDown, ChevronUp, Loader2, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

export default function Admin() {
  const { currentUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [allTransactions, setAllTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedUser, setExpandedUser] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  async function fetchData() {
    setError('');
    try {
      // Fetch all users
      const usersSnap = await getDocs(collection(db, 'users'));
      const usersData = usersSnap.docs.map(d => ({ id: d.id, ...d.data() }));

      // Fetch all transactions
      const txSnap = await getDocs(query(collection(db, 'transactions'), orderBy('date', 'desc')));
      const txData = txSnap.docs.map(d => ({ id: d.id, ...d.data() }));

      setUsers(usersData);
      setAllTransactions(txData);
    } catch (err) {
      setError('Failed to load data. Make sure Firestore security rules allow admin access.');
      console.error(err);
    }
    setLoading(false);
    setRefreshing(false);
  }

  useEffect(() => { fetchData(); }, []);

  async function handleRefresh() {
    setRefreshing(true);
    await fetchData();
  }

  // Computed stats from real data
  const totalUsers = users.length;
  const totalTransactions = allTransactions.length;
  const totalIncome = allTransactions.filter(t => t.type === 'Income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = allTransactions.filter(t => t.type === 'Expense').reduce((s, t) => s + t.amount, 0);

  // Group transactions by userId for per-user breakdown
  const txByUser = allTransactions.reduce((acc, tx) => {
    if (!acc[tx.userId]) acc[tx.userId] = [];
    acc[tx.userId].push(tx);
    return acc;
  }, {});

  const tabs = [
    { id: 'overview', icon: Activity, label: 'Overview' },
    { id: 'users', icon: Users, label: 'Users & Data' },
  ];

  return (
    <div className="min-h-screen bg-[var(--theme-bg-main)] overflow-y-auto p-4 md:p-8 transition-colors duration-200">
      <div className="max-w-6xl mx-auto space-y-6 pb-20 md:pb-0">

        {/* Header */}
        <header className="border-b border-[var(--theme-border)] pb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
                <ShieldAlert className="w-6 h-6 text-danger" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-[var(--theme-text-main)]">Admin Center</h1>
                <p className="text-[var(--theme-text-muted)] text-sm">Signed in as <span className="text-primary-400">{currentUser?.email}</span></p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex items-center gap-2 px-3 py-2 text-[var(--theme-text-muted)] hover:text-[var(--theme-text-main)] hover:bg-[var(--theme-bg-surface)] rounded-xl transition-all text-sm"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 text-[var(--theme-text-muted)] hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          </div>
        </header>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl text-sm">
            ⚠️ {error}
            <p className="mt-2 text-xs opacity-80">Update your Firestore rules to allow admin reads — see instructions below.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar Nav */}
          <div className="space-y-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === tab.id ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' : 'text-[var(--theme-text-muted)] hover:bg-[var(--theme-bg-surface)] hover:text-[var(--theme-text-main)]'}`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {loading ? (
              <div className="glass-panel p-12 flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-8 h-8 text-primary-400 animate-spin" />
                <p className="text-[var(--theme-text-muted)] text-sm">Loading live data from Firestore...</p>
              </div>
            ) : (
              <>
                {/* OVERVIEW TAB */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    {/* KPI Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="glass-panel p-5 border-l-4 border-l-primary-500">
                        <p className="text-[var(--theme-text-muted)] text-xs mb-1">Total Users</p>
                        <h2 className="text-2xl font-bold text-[var(--theme-text-main)]">{totalUsers}</h2>
                      </div>
                      <div className="glass-panel p-5 border-l-4 border-l-indigo-500">
                        <p className="text-[var(--theme-text-muted)] text-xs mb-1">Transactions</p>
                        <h2 className="text-2xl font-bold text-[var(--theme-text-main)]">{totalTransactions}</h2>
                      </div>
                      <div className="glass-panel p-5 border-l-4 border-l-success">
                        <p className="text-[var(--theme-text-muted)] text-xs mb-1">Total Income</p>
                        <h2 className="text-xl font-bold text-[var(--theme-text-main)]">₹{totalIncome.toLocaleString('en-IN')}</h2>
                      </div>
                      <div className="glass-panel p-5 border-l-4 border-l-danger">
                        <p className="text-[var(--theme-text-muted)] text-xs mb-1">Total Expenses</p>
                        <h2 className="text-xl font-bold text-[var(--theme-text-main)]">₹{totalExpense.toLocaleString('en-IN')}</h2>
                      </div>
                    </div>

                    {/* Recent Transactions across all users */}
                    <div className="glass-panel p-6">
                      <h3 className="text-lg font-bold text-[var(--theme-text-main)] mb-4">Latest Transactions (All Users)</h3>
                      {allTransactions.length === 0 ? (
                        <p className="text-[var(--theme-text-muted)] text-sm text-center py-6">No transactions recorded yet.</p>
                      ) : (
                        <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                          {allTransactions.slice(0, 20).map(tx => (
                            <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${tx.type === 'Income' ? 'bg-success/20 text-success' : 'bg-danger/10 text-danger'}`}>
                                  {tx.type === 'Income' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                                </div>
                                <div>
                                  <p className="text-[var(--theme-text-main)] text-sm font-medium">{tx.category}</p>
                                  <p className="text-xs text-[var(--theme-text-muted)]">{tx.date} • {tx.userId?.slice(0, 8)}...</p>
                                </div>
                              </div>
                              <span className={`font-bold text-sm ${tx.type === 'Income' ? 'text-success' : 'text-danger'}`}>
                                {tx.type === 'Income' ? '+' : '-'}₹{parseFloat(tx.amount).toLocaleString('en-IN')}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* USERS TAB */}
                {activeTab === 'users' && (
                  <div className="space-y-4">
                    {users.length === 0 ? (
                      <div className="glass-panel p-12 text-center">
                        <Users className="w-10 h-10 text-[var(--theme-text-muted)] mx-auto mb-3" />
                        <p className="text-[var(--theme-text-muted)]">No users found in Firestore.</p>
                        <p className="text-xs text-[var(--theme-text-muted)] mt-1 opacity-70">Users appear here once they sign up through the app.</p>
                      </div>
                    ) : (
                      users.map(user => {
                        const userTx = txByUser[user.id] || [];
                        const userIncome = userTx.filter(t => t.type === 'Income').reduce((s, t) => s + t.amount, 0);
                        const userExpense = userTx.filter(t => t.type === 'Expense').reduce((s, t) => s + t.amount, 0);
                        const isExpanded = expandedUser === user.id;
                        const isAdmin = user.email === import.meta.env.VITE_ADMIN_EMAIL;

                        return (
                          <div key={user.id} className="glass-panel overflow-hidden">
                            {/* User Row */}
                            <button
                              onClick={() => setExpandedUser(isExpanded ? null : user.id)}
                              className="w-full flex items-center justify-between p-5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 font-bold text-sm">
                                  {user.email?.[0]?.toUpperCase() || '?'}
                                </div>
                                <div className="text-left">
                                  <div className="flex items-center gap-2">
                                    <p className="text-[var(--theme-text-main)] font-medium text-sm">{user.email}</p>
                                    {isAdmin && <span className="text-[10px] bg-red-500/20 text-danger px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Admin</span>}
                                  </div>
                                  <p className="text-xs text-[var(--theme-text-muted)]">Joined: {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN') : 'N/A'} • {userTx.length} transactions</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-6">
                                <div className="text-right hidden sm:block">
                                  <p className="text-xs text-[var(--theme-text-muted)]">Balance</p>
                                  <p className={`font-bold text-sm ${userIncome - userExpense >= 0 ? 'text-success' : 'text-danger'}`}>
                                    ₹{(userIncome - userExpense).toLocaleString('en-IN')}
                                  </p>
                                </div>
                                {isExpanded ? <ChevronUp className="w-4 h-4 text-[var(--theme-text-muted)]" /> : <ChevronDown className="w-4 h-4 text-[var(--theme-text-muted)]" />}
                              </div>
                            </button>

                            {/* Expanded User Details */}
                            {isExpanded && (
                              <div className="border-t border-[var(--theme-border)] p-5 space-y-4">
                                {/* User Stats */}
                                <div className="grid grid-cols-3 gap-3">
                                  <div className="bg-success/10 rounded-xl p-3 text-center">
                                    <p className="text-xs text-[var(--theme-text-muted)] mb-1">Income</p>
                                    <p className="font-bold text-success text-sm">₹{userIncome.toLocaleString('en-IN')}</p>
                                  </div>
                                  <div className="bg-danger/10 rounded-xl p-3 text-center">
                                    <p className="text-xs text-[var(--theme-text-muted)] mb-1">Expenses</p>
                                    <p className="font-bold text-danger text-sm">₹{userExpense.toLocaleString('en-IN')}</p>
                                  </div>
                                  <div className="bg-primary-500/10 rounded-xl p-3 text-center">
                                    <p className="text-xs text-[var(--theme-text-muted)] mb-1">Net Balance</p>
                                    <p className={`font-bold text-sm ${userIncome - userExpense >= 0 ? 'text-success' : 'text-danger'}`}>₹{(userIncome - userExpense).toLocaleString('en-IN')}</p>
                                  </div>
                                </div>

                                {/* User Info */}
                                <div className="text-xs text-[var(--theme-text-muted)] flex gap-4 flex-wrap">
                                  <span>UID: <code className="bg-[var(--theme-bg-surface)] px-1.5 py-0.5 rounded text-[var(--theme-text-main)]">{user.id}</code></span>
                                  <span>Email: <code className="bg-[var(--theme-bg-surface)] px-1.5 py-0.5 rounded text-[var(--theme-text-main)]">{user.email}</code></span>
                                </div>

                                {/* User Transactions */}
                                <div>
                                  <h4 className="text-sm font-semibold text-[var(--theme-text-main)] mb-2">Transaction History</h4>
                                  {userTx.length === 0 ? (
                                    <p className="text-[var(--theme-text-muted)] text-xs py-3 text-center">No transactions for this user.</p>
                                  ) : (
                                    <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                                      {userTx.map(tx => (
                                        <div key={tx.id} className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--theme-bg-surface)] text-sm">
                                          <div className="flex items-center gap-2">
                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${tx.type === 'Income' ? 'bg-success/20 text-success' : 'bg-danger/10 text-danger'}`}>
                                              {tx.type === 'Income' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                            </div>
                                            <div>
                                              <span className="text-[var(--theme-text-main)] font-medium">{tx.category}</span>
                                              {tx.note && <span className="text-[var(--theme-text-muted)] ml-2 text-xs">• {tx.note}</span>}
                                            </div>
                                          </div>
                                          <div className="flex items-center gap-4">
                                            <span className="text-xs text-[var(--theme-text-muted)]">{tx.date}</span>
                                            <span className={`font-bold ${tx.type === 'Income' ? 'text-success' : 'text-danger'}`}>
                                              {tx.type === 'Income' ? '+' : '-'}₹{parseFloat(tx.amount).toLocaleString('en-IN')}
                                            </span>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
