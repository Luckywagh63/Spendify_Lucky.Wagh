import { useState, useMemo } from "react";
import ExpenseCard from "./ExpenseCard";
import { CATEGORIES } from "../utils/constants";

export default function ExpenseList({ expenses, onDelete, onClearAll }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      const matchCat = filter === "all" || e.category === filter;
      const matchSearch =
        !search || e.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [expenses, filter, search]);

  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <img
          src="https://illustrations.popsy.co/amber/digital-nomad.svg"
          alt="No expenses"
          className="w-40 h-40 mb-4 opacity-70"
        />
        <p className="font-display text-xl text-ink mb-1">No expenses yet</p>
        <p className="text-sm text-muted">Add your first expense using the form above.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Search + Filter bar */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search expenses…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-base pl-9 text-sm"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="input-base sm:w-44 appearance-none cursor-pointer text-sm"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.emoji} {c.label}
            </option>
          ))}
        </select>
      </div>

      {/* Count + Clear */}
      <div className="flex items-center justify-between px-0.5">
        <p className="text-xs text-muted">
          {filtered.length} of {expenses.length} expenses
        </p>
        {expenses.length > 0 && (
          <>
            {showConfirm ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted">Clear all?</span>
                <button
                  onClick={() => { onClearAll(); setShowConfirm(false); }}
                  className="text-xs text-danger font-medium hover:underline"
                >
                  Yes, clear
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="text-xs text-muted font-medium hover:underline"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowConfirm(true)}
                className="text-xs text-muted hover:text-danger transition-colors"
              >
                Clear all
              </button>
            )}
          </>
        )}
      </div>

      {/* List */}
      <div className="space-y-2">
        {filtered.length === 0 ? (
          <div className="text-center py-8 text-muted text-sm">
            No expenses match your search.
          </div>
        ) : (
          filtered.map((expense) => (
            <ExpenseCard key={expense.id} expense={expense} onDelete={onDelete} />
          ))
        )}
      </div>
    </div>
  );
}
