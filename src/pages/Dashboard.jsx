import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { ArrowUpRight, ArrowDownRight, IndianRupee, Wallet, TrendingUp, AlertCircle } from 'lucide-react';
import AIInsights from '../components/AIInsights';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const { transactions, budget, loading } = useData();
  const { currentUser } = useAuth();

  if (loading) return <div className="text-[var(--theme-text-main)] p-8">Loading dashboard...</div>;

  const totalIncome = transactions.filter(t => t.type === 'Income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'Expense').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalExpense;

  const expensesByCategory = transactions
    .filter(t => t.type === 'Expense')
    .reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});

  const chartData = {
    labels: Object.keys(expensesByCategory),
    datasets: [
      {
        data: Object.values(expensesByCategory),
        backgroundColor: [
          '#38bdf8', '#818cf8', '#34d399', '#f472b6', '#fbbf24', '#f87171'
        ],
        borderWidth: 0,
        hoverOffset: 4
      },
    ],
  };

  const budgetPercent = budget > 0 ? Math.min((totalExpense / budget) * 100, 100) : 0;
  const isOverBudget = budget > 0 && totalExpense > budget;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20 md:pb-0">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--theme-text-main)] mb-2">Overview</h1>
        <p className="text-[var(--theme-text-muted)]">Welcome back! Here's your financial summary.</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wallet className="w-24 h-24 text-primary-400" />
          </div>
          <p className="text-[var(--theme-text-muted)] text-sm font-medium mb-1">Total Balance</p>
          <h2 className="text-4xl font-bold text-[var(--theme-text-main)] mb-2 flex items-center">
            <IndianRupee className="w-8 h-8 text-primary-400 mr-1" />
            {balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>
        </div>
        
        <div className="glass-panel p-6 relative overflow-hidden group border-l-4 border-l-success">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[var(--theme-text-muted)] text-sm font-medium mb-1">Total Income</p>
              <h2 className="text-2xl font-bold text-[var(--theme-text-main)]">+₹{totalIncome.toLocaleString('en-IN')}</h2>
            </div>
            <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
              <ArrowUpRight className="text-success w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 relative overflow-hidden group border-l-4 border-l-danger">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[var(--theme-text-muted)] text-sm font-medium mb-1">Total Expenses</p>
              <h2 className="text-2xl font-bold text-[var(--theme-text-main)]">-₹{totalExpense.toLocaleString('en-IN')}</h2>
            </div>
            <div className="w-10 h-10 rounded-full bg-danger/20 flex items-center justify-center">
              <ArrowDownRight className="text-danger w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights Section */}
      <AIInsights transactions={transactions} budget={budget} totalExpense={totalExpense} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Progress */}
        <div className="glass-panel p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-[var(--theme-text-main)] flex items-center">
              <TrendingUp className="mr-2 w-5 h-5 text-indigo-400" />
              Monthly Budget
            </h3>
            {isOverBudget && (
              <span className="flex items-center text-xs font-medium text-danger bg-danger/10 px-2 py-1 rounded-full">
                <AlertCircle className="w-3 h-3 mr-1" />
                Exceeded
              </span>
            )}
          </div>
          
          {budget > 0 ? (
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-[var(--theme-text-muted)]">Spent: <strong className="text-[var(--theme-text-main)]">₹{totalExpense.toLocaleString('en-IN')}</strong></span>
                <span className="text-[var(--theme-text-muted)]">Budget: <strong className="text-[var(--theme-text-main)]">₹{budget.toLocaleString('en-IN')}</strong></span>
              </div>
              <div className="w-full h-3 bg-[var(--theme-bg-main)] rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${isOverBudget ? 'bg-danger' : 'bg-gradient-to-r from-primary-500 to-indigo-500'}`}
                  style={{ width: `${Math.min(budgetPercent, 100)}%` }}
                ></div>
              </div>
              <p className="text-xs text-[var(--theme-text-muted)] mt-3 text-right">
                {budgetPercent.toFixed(1)}% used
              </p>
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-[var(--theme-text-muted)] text-sm mb-3">No budget set for this month.</p>
            </div>
          )}
        </div>

        {/* Expenses Chart */}
        <div className="glass-panel p-6 flex flex-col">
          <h3 className="text-lg font-bold text-[var(--theme-text-main)] mb-6">Expenses by Category</h3>
          <div className="flex-1 flex items-center justify-center relative min-h-[200px]">
            {Object.keys(expensesByCategory).length > 0 ? (
              <div className="w-[200px] h-[200px] relative">
                <Doughnut 
                  data={chartData} 
                  options={{ 
                    cutout: '75%', 
                    plugins: { 
                      legend: { display: false },
                      tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#cbd5e1',
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 8
                      }
                    } 
                  }} 
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[var(--theme-text-muted)] text-xs">Total</span>
                  <span className="text-[var(--theme-text-main)] font-bold text-xl">₹{totalExpense.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ) : (
              <p className="text-[var(--theme-text-muted)] text-sm">No expenses to display yet.</p>
            )}
          </div>
          
          {/* Custom Legend */}
          {Object.keys(expensesByCategory).length > 0 && (
             <div className="mt-4 flex flex-wrap gap-3 justify-center">
               {Object.entries(expensesByCategory).map(([category, amount], i) => (
                 <div key={category} className="flex items-center text-xs text-[var(--theme-text-muted)]">
                   <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: chartData.datasets[0].backgroundColor[i % chartData.datasets[0].backgroundColor.length] }}></span>
                   {category} ({Math.round(amount/totalExpense*100)}%)
                 </div>
               ))}
             </div>
          )}
        </div>
      </div>

      {/* Recent Transactions list snippet */}
      <div className="glass-panel p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-[var(--theme-text-main)]">Recent Transactions</h3>
        </div>
        
        {transactions.length > 0 ? (
          <div className="space-y-3">
            {transactions.slice(0, 5).map(t => (
              <div key={t.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === 'Income' ? 'bg-success/20 text-success' : 'bg-[var(--theme-bg-surface)] text-[var(--theme-text-muted)]'}`}>
                    {t.type === 'Income' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="text-[var(--theme-text-main)] font-medium">{t.category}</h4>
                    <p className="text-xs text-[var(--theme-text-muted)]">{t.date} {t.note && `• ${t.note}`}</p>
                  </div>
                </div>
                <div className={`font-bold ${t.type === 'Income' ? 'text-success' : 'text-[var(--theme-text-main)]'}`}>
                  {t.type === 'Income' ? '+' : '-'}₹{parseFloat(t.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[var(--theme-text-muted)] text-sm text-center py-4">No transactions found.</p>
        )}
      </div>
    </div>
  );
}
