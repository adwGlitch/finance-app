import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Trash2, Search, ArrowDownRight, ArrowUpRight } from 'lucide-react';

export default function History() {
  const { transactions, deleteTransaction, loading } = useData();
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [search, setSearch] = useState('');

  if (loading) return <div className="text-[var(--theme-text-main)] p-8">Loading...</div>;

  const filtered = transactions.filter(t => {
    const matchCategory = filterCategory === 'All' || t.category === filterCategory;
    const matchType = filterType === 'All' || t.type === filterType;
    const matchSearch = t.note?.toLowerCase().includes(search.toLowerCase()) || 
                        t.category.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchType && matchSearch;
  });

  // Get unique categories for filter
  const categories = ['All', ...new Set(transactions.map(t => t.category))];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20 md:pb-0">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--theme-text-main)] mb-2">Transaction History</h1>
        <p className="text-[var(--theme-text-muted)]">View and manage your past transactions</p>
      </header>

      <div className="glass-panel p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-5 h-5 text-[var(--theme-text-muted)]" />
            <input 
              type="text" 
              placeholder="Search notes or categories..." 
              className="glass-input pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <select 
              className="glass-input bg-black/5 dark:bg-[var(--theme-bg-main)]/50 appearance-none min-w-[150px]"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All" className="bg-[var(--theme-bg-surface)]">All Types</option>
              <option value="Expense" className="bg-[var(--theme-bg-surface)]">Expenses</option>
              <option value="Income" className="bg-[var(--theme-bg-surface)]">Income</option>
            </select>
            <select 
              className="glass-input bg-black/5 dark:bg-[var(--theme-bg-main)]/50 appearance-none min-w-[150px]"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat} className="bg-[var(--theme-bg-surface)]">
                  {cat === 'All' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          {filtered.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--theme-border)] text-[var(--theme-text-muted)] text-sm">
                  <th className="py-3 px-4 font-medium">Type</th>
                  <th className="py-3 px-4 font-medium">Date</th>
                  <th className="py-3 px-4 font-medium">Category</th>
                  <th className="py-3 px-4 font-medium">Note</th>
                  <th className="py-3 px-4 font-medium text-right">Amount</th>
                  <th className="py-3 px-4 font-medium text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(t => (
                  <tr key={t.id} className="border-b border-[var(--theme-border)] hover:hover:bg-black/5 dark:bg-white/5 transition-colors group">
                    <td className="py-4 px-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${t.type === 'Income' ? 'bg-success/20 text-success' : 'bg-[var(--theme-bg-surface)] text-[var(--theme-text-muted)]'}`}>
                        {t.type === 'Income' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-[var(--theme-text-main)] text-sm">{t.date}</td>
                    <td className="py-4 px-4 text-[var(--theme-text-main)] text-sm font-medium">{t.category}</td>
                    <td className="py-4 px-4 text-[var(--theme-text-muted)] text-sm max-w-xs truncate">{t.note || '-'}</td>
                    <td className={`py-4 px-4 text-right font-bold ${t.type === 'Income' ? 'text-success' : 'text-[var(--theme-text-main)]'}`}>
                      {t.type === 'Income' ? '+' : '-'}₹{parseFloat(t.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-4 px-4 text-center text-[var(--theme-text-muted)]">
                      <button 
                        onClick={() => deleteTransaction(t.id)} 
                        className="p-2 rounded-lg hover:bg-red-500/20 hover:text-red-400 transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100"
                        title="Delete Transaction"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-12 text-center text-[var(--theme-text-muted)]">
              <p>No transactions match your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
