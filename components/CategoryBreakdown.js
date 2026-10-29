import { CATEGORIES, getCategoryById, formatAmount } from "../utils/constants";


export default function CategoryBreakdown({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const grouped = CATEGORIES.map((cat) => {
    const catExpenses = expenses.filter((e) => e.category === cat.id);
    const amount = catExpenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const count = catExpenses.length;
    const pct = total > 0 ? (amount / total) * 100 : 0;
    return { ...cat, amount, count, pct };
  }).filter((c) => c.amount > 0).sort((a, b) => b.amount - a.amount);

  if (grouped.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="text-4xl mb-3">📊</div>
        <p className="text-muted text-sm">Add expenses to see your breakdown</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {grouped.map((cat, i) => (
        <div key={cat.id} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <span className="text-base">{cat.emoji}</span>
              <span className="text-sm font-medium text-ink">{cat.label}</span>
              <span className="text-xs text-muted">
                {cat.count} item{cat.count !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="text-right">
              <span className="font-mono text-sm font-semibold text-ink">
                {formatAmount(cat.amount)}
              </span>
              <span className="text-xs text-muted ml-1.5">{cat.pct.toFixed(1)}%</span>
            </div>
          </div>
          <div className="h-2 bg-sand rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${cat.pct}%`,
                backgroundColor: cat.chart,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
