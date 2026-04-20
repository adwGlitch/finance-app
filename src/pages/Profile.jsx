import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { User, Shield, Save } from 'lucide-react';

export default function Profile() {
  const { currentUser } = useAuth();
  const { budget, updateBudget } = useData();
  const [budgetInput, setBudgetInput] = useState(budget || '');
  const [saved, setSaved] = useState(false);

  async function handleSaveBudget(e) {
    e.preventDefault();
    await updateBudget(budgetInput);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 md:pb-0">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--theme-text-main)] mb-2">Profile & Settings</h1>
        <p className="text-[var(--theme-text-muted)]">Manage your account and preferences</p>
      </header>

      {/* Account Info */}
      <div className="glass-panel p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-primary-500/20 flex items-center justify-center border border-primary-500/30">
            <User className="w-8 h-8 text-primary-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--theme-text-main)]">{currentUser?.email}</h2>
            <div className="flex items-center text-xs text-[var(--theme-text-muted)] mt-1">
              <Shield className="w-3 h-3 mr-1" />
              Verified Account
            </div>
          </div>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="glass-panel p-6">
        <h3 className="text-lg font-bold text-[var(--theme-text-main)] mb-4">Financial Goals</h3>
        
        <form onSubmit={handleSaveBudget} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--theme-text-muted)] mb-1">Monthly Budget Limit</label>
            <p className="text-xs text-[var(--theme-text-muted)] mb-3">Set a threshold to track your spending limits.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <span className="absolute left-4 top-3 text-[var(--theme-text-muted)] font-medium">₹</span>
                <input 
                  type="number" 
                  step="0.01" 
                  className="glass-input pl-8" 
                  placeholder="0.00" 
                  value={budgetInput}
                  onChange={(e) => setBudgetInput(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-primary sm:w-auto w-full">
                <Save className="w-4 h-4" /> Save
              </button>
            </div>
            {saved && (
              <p className="text-success text-sm mt-3 flex items-center">
                Budget updated successfully!
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
