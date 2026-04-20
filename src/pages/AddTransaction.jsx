import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';
import { PlusCircle } from 'lucide-react';

const CATEGORIES = {
  Expense: ['Food & Dining', 'Transportation', 'Housing', 'Entertainment', 'Shopping', 'Health', 'Bills', 'Other'],
  Income: ['Salary', 'Freelance', 'Investments', 'Gifts', 'Other']
};

export default function AddTransaction() {
  const { addTransaction } = useData();
  const navigate = useNavigate();

  const [type, setType] = useState('Expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES['Expense'][0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!amount || !category || !date) return;
    
    setLoading(true);
    await addTransaction({
      type,
      amount,
      category,
      date,
      note
    });
    setLoading(false);
    navigate('/');
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 md:pb-0">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--theme-text-main)] mb-2">New Transaction</h1>
        <p className="text-[var(--theme-text-muted)]">Record your income or expense</p>
      </header>

      <div className="glass-panel p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Type Toggle */}
          <div className="flex bg-black/5 dark:bg-[var(--theme-bg-main)]/50 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setType('Expense');
                setCategory(CATEGORIES['Expense'][0]);
              }}
              className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all ${type === 'Expense' ? 'bg-danger text-[var(--theme-text-main)] shadow-lg shadow-danger/20' : 'text-[var(--theme-text-muted)] hover:text-slate-200'}`}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => {
                setType('Income');
                setCategory(CATEGORIES['Income'][0]);
              }}
              className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all ${type === 'Income' ? 'bg-success text-[var(--theme-text-main)] shadow-lg shadow-success/20' : 'text-[var(--theme-text-muted)] hover:text-slate-200'}`}
            >
              Income
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-[var(--theme-text-muted)] mb-1">Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-[var(--theme-text-muted)] font-medium">₹</span>
                <input 
                  type="number" 
                  step="0.01" 
                  required 
                  min="0.01"
                  className="glass-input pl-8" 
                  placeholder="0.00" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--theme-text-muted)] mb-1">Date</label>
              <input 
                type="date" 
                required 
                className="glass-input" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--theme-text-muted)] mb-1">Category</label>
            <select 
              className="glass-input appearance-none bg-black/5 dark:bg-[var(--theme-bg-main)]/50"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES[type].map(cat => (
                <option key={cat} value={cat} className="bg-[var(--theme-bg-surface)] text-[var(--theme-text-main)]">{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--theme-text-muted)] mb-1">Notes (Optional)</label>
            <textarea 
              rows="3" 
              className="glass-input resize-none" 
              placeholder="What was this for?"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            ></textarea>
          </div>

          <button 
            disabled={loading} 
            type="submit" 
            className={`w-full py-4 rounded-xl text-[var(--theme-text-main)] font-medium transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg ${
              type === 'Expense' 
                ? 'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 shadow-red-500/25' 
                : 'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 shadow-emerald-500/25'
            }`}
          >
            <PlusCircle className="w-5 h-5" />
            Add {type}
          </button>
        </form>
      </div>
    </div>
  );
}
