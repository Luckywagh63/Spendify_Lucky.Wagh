import { getCategoryById, formatAmount } from "../utils/constants";

export default function ExpenseCard({ expense, onDelete }) {
  const cat = getCategoryById(expense.category);

  const formattedDate = new Date(expense.date + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="animate-slide-in flex items-center gap-4 p-4 bg-white rounded-2xl border border-sand hover:border-warm hover:shadow-md transition-all duration-200 group">
      <div className="w-12 h-12 rounded-xl bg-cream flex items-center justify-center text-2xl flex-shrink-0 border border-sand">
        {cat.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold text-ink text-base truncate leading-tight">{expense.name}</p>
          <span className="font-mono font-bold text-ink text-base whitespace-nowrap">
            {formatAmount(expense.amount)}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-1.5">
          <span className={`tag border ${cat.color}`}>{cat.label}</span>
          <span className="text-sm text-muted">{formattedDate}</span>
          {expense.note && (
            <span className="text-sm text-muted truncate hidden sm:block">· {expense.note}</span>
          )}
        </div>
      </div>
      <button
        onClick={() => onDelete(expense.id)}
        className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-xl text-warm hover:text-danger hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all duration-150"
        title="Delete expense"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}