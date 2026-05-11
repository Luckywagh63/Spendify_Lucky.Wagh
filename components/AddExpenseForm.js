import { useState } from "react";
import { CATEGORIES } from "../utils/constants";

const EMPTY_FORM = {
  name: "",
  amount: "",
  category: "food",
  date: new Date().toISOString().split("T")[0],
  note: "",
};

export default function AddExpenseForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      e.amount = "Enter a valid amount";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onAdd(form);
    setForm({ ...EMPTY_FORM, date: new Date().toISOString().split("T")[0] });
    setErrors({});
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  }

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name + Amount */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wide">
            Expense Name
          </label>
          <input
            type="text"
            placeholder="e.g. Team lunch, Flight ticket…"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={`input-base ${errors.name ? "border-danger/60 focus:ring-danger/20" : ""}`}
          />
          {errors.name && <p className="text-danger text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wide">
            Amount (USD)
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted font-mono text-sm">
              $
            </span>
            <input
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => set("amount", e.target.value)}
              className={`input-base pl-7 ${errors.amount ? "border-danger/60 focus:ring-danger/20" : ""}`}
            />
          </div>
          {errors.amount && <p className="text-danger text-xs mt-1">{errors.amount}</p>}
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-xs font-medium text-muted mb-2 uppercase tracking-wide">
          Category
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => set("category", cat.id)}
              className={`flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl border text-xs font-medium transition-all duration-150
                ${
                  form.category === cat.id
                    ? "border-accent bg-accent/10 text-accent-dark shadow-sm"
                    : "border-sand bg-white text-muted hover:border-warm hover:bg-cream"
                }`}
            >
              <span className="text-base">{cat.emoji}</span>
              <span className="leading-tight text-center" style={{ fontSize: "10px" }}>
                {cat.label.split(" ")[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Date + Note */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wide">
            Date
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
            className="input-base"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wide">
            Note (optional)
          </label>
          <input
            type="text"
            placeholder="Add a short note…"
            value={form.note}
            onChange={(e) => set("note", e.target.value)}
            className="input-base"
          />
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className={`btn-primary w-full flex items-center justify-center gap-2 ${
          success ? "bg-success" : ""
        }`}
      >
        {success ? (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            Expense Added!
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Add Expense
          </>
        )}
      </button>
    </form>
  );
}
