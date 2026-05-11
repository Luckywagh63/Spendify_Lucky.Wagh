import { formatAmount } from "../utils/constants";

export default function StatsBar({ expenses, total }) {
  const thisMonth = expenses.filter((e) => {
    const d = new Date(e.date);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  const monthTotal = thisMonth.reduce((s, e) => s + Number(e.amount), 0);
  const avgPerExpense = expenses.length > 0 ? total / expenses.length : 0;
  const largest = expenses.reduce((max, e) => (Number(e.amount) > Number(max?.amount || 0) ? e : max), null);

  const stats = [
    { label: "Total Expenses", value: expenses.length, sub: "all time entries", icon: "📋", big: true },
    { label: "This Month", value: formatAmount(monthTotal), sub: `${thisMonth.length} items logged`, icon: "📅", big: false },
    { label: "Avg per Entry", value: formatAmount(avgPerExpense), sub: "per expense", icon: "📊", big: false },
    { label: "Largest Expense", value: largest ? formatAmount(largest.amount) : "—", sub: largest ? largest.name : "none yet", icon: "💰", big: false },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="card p-5 animate-fade-up hover:shadow-md transition-shadow duration-200"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="flex items-start justify-between mb-3">
            <span className="text-2xl">{stat.icon}</span>
          </div>
          <p className="font-mono font-bold text-ink text-2xl leading-tight">
            {stat.value}
          </p>
          <p className="text-sm font-semibold text-ink mt-1">{stat.label}</p>
          <p className="text-xs text-muted mt-0.5 truncate">{stat.sub}</p>
        </div>
      ))}
    </div>
  );
}