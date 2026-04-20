import { BrainCircuit, Sparkles, AlertTriangle, TrendingDown } from 'lucide-react';

export default function AIInsights({ transactions, budget, totalExpense }) {
  const expenses = transactions.filter(t => t.type === 'Expense');
  
  const generateInsights = () => {
    const insights = [];

    if (expenses.length === 0) {
      return [{ type: 'info', icon: Sparkles, text: 'Add some expenses to get AI-powered insights!' }];
    }

    // Insight 1: Budget Analysis
    if (budget > 0) {
      const budgetPercent = (totalExpense / budget) * 100;
      if (budgetPercent > 90) {
        insights.push({
          type: 'danger',
          icon: AlertTriangle,
          text: `You have consumed ${budgetPercent.toFixed(1)}% of your monthly budget. Hold off on non-essential purchases!`
        });
      } else if (budgetPercent < 50 && expenses.length > 5) {
        insights.push({
          type: 'success',
          icon: TrendingDown,
          text: `Great job! You are well within your budget limit (${budgetPercent.toFixed(1)}%). Keep up the disciplined spending.`
        });
      }
    }

    // Insight 2: Top Category Analysis
    const categoryTotals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});
    
    const topCategory = Object.keys(categoryTotals).reduce((a, b) => categoryTotals[a] > categoryTotals[b] ? a : b, null);
    
    if (topCategory && totalExpense > 0) {
      const catPercent = (categoryTotals[topCategory] / totalExpense) * 100;
      if (catPercent > 40) {
        insights.push({
          type: 'warning',
          icon: BrainCircuit,
          text: `${topCategory} makes up ${catPercent.toFixed(1)}% of your total expenses. Consider setting a strict limit for this category.`
        });
      }
    }

    // Insight 3: Frequent small transactions (e.g. coffee)
    const smallTransactions = expenses.filter(t => t.amount <= 15).length;
    if (smallTransactions > 10) {
      insights.push({
        type: 'info',
        icon: BrainCircuit,
        text: `You have ${smallTransactions} small transactions under ₹15. These often add up unnoticeably over time.`
      });
    }

    // Default insight if none triggered and we have expenses
    if (insights.length === 0) {
      insights.push({
        type: 'info',
        icon: Sparkles,
        text: 'Your spending looks balanced right now. Good job categorizing your transactions.'
      });
    }

    return insights;
  };

  const insights = generateInsights();

  return (
    <div className="glass-panel p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
          <BrainCircuit className="w-5 h-5 text-indigo-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[var(--theme-text-main)] flex items-center gap-2">
            AI Insights <span className="text-[10px] uppercase font-bold tracking-wider bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full">Beta</span>
          </h3>
          <p className="text-[var(--theme-text-muted)] text-xs">Smart analysis of your spending habits</p>
        </div>
      </div>

      <div className="space-y-3">
        {insights.map((insight, idx) => {
          const Icon = insight.icon;
          const bgColors = {
            info: 'bg-indigo-500/10 border-indigo-500/20',
            warning: 'bg-amber-500/10 border-amber-500/20',
            danger: 'bg-red-500/10 border-red-500/20',
            success: 'bg-emerald-500/10 border-emerald-500/20',
          };
          const iconColors = {
            info: 'text-indigo-400',
            warning: 'text-amber-400',
            danger: 'text-red-400',
            success: 'text-emerald-400',
          };

          return (
            <div key={idx} className={`flex items-start gap-3 p-4 rounded-xl border ${bgColors[insight.type]}`}>
              <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${iconColors[insight.type]}`} />
              <p className="text-sm leading-relaxed text-[var(--theme-text-main)]">{insight.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
