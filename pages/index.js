import Head from "next/head";
import { useState } from "react";
import AddExpenseForm from "../components/AddExpenseForm";
import ExpenseList from "../components/ExpenseList";
import CategoryBreakdown from "../components/CategoryBreakdown";
import CurrencyConverter from "../components/CurrencyConverter";
import StatsBar from "../components/StatsBar";
import { useExpenses } from "../hooks/useExpenses";

export default function Home() {
  const { expenses, addExpense, deleteExpense, clearAll, total, loaded } = useExpenses();
  const [tab, setTab] = useState("expenses");
  const [formOpen, setFormOpen] = useState(false);

  if (!loaded) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="flex items-center gap-3 text-muted">
          <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span className="text-lg">Loading your expenses…</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Spendly — Personal Expense Tracker</title>
        <meta name="description" content="Track, categorise and convert your expenses in real time." />
        <link rel="icon" href="https://fav.farm/💸" />
      </Head>

      <div className="min-h-screen bg-cream">

        {/* ── NAVBAR ── */}
        <header className="absolute top-0 left-0 right-0 z-30">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">💸</span>
              <span className="font-display text-2xl font-bold text-white tracking-tight drop-shadow">
                Spendly
              </span>
            
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden sm:flex items-center gap-2 text-sm text-white/80">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Live exchange rates
              </span>
              <button
                onClick={() => setFormOpen((o) => !o)}
                className="flex items-center gap-2 bg-white text-ink font-semibold px-5 py-2.5 rounded-xl shadow-lg hover:bg-cream transition-all duration-200 active:scale-95 text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
                Add Expense
              </button>
            </div>
          </div>
        </header>

        {/* ── HERO ── */}
        <section className="relative min-h-[600px] flex items-center overflow-hidden">
          {/* Background image */}
          <img
            src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1600&q=85"
            alt="Finance hero"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-ink/85 via-ink/70 to-accent-dark/60" />
          {/* Decorative blobs */}
          <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute bottom-0 left-10 w-96 h-64 rounded-full bg-white/5 blur-3xl" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 pt-28 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white/90 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Real-time currency conversion
              </div>
              <h1 className="font-display text-5xl sm:text-6xl font-bold text-white leading-tight mb-6">
                Track every<br />
                <span className="text-accent-light">rupee</span> you spend.
              </h1>
              <p className="text-white/70 text-xl leading-relaxed mb-10 max-w-md">
                Log expenses, see category breakdowns, and convert totals to any currency — all in one beautiful dashboard.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => { setFormOpen(true); document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-accent/30 transition-all duration-200 active:scale-95 text-base"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                  Start Tracking Free
                </button>
                <button
                  onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl backdrop-blur-sm transition-all duration-200 text-base"
                >
                  View Dashboard ↓
                </button>
              </div>

              {/* Mini trust stats */}
              <div className="flex items-center gap-8 mt-10">
                {[
                  { val: "7", label: "Categories" },
                  { val: "10+", label: "Currencies" },
                  { val: "100%", label: "Free & Local" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-2xl font-bold text-white">{s.val}</p>
                    <p className="text-white/60 text-sm">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: floating feature card */}
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 shadow-2xl">
                <p className="text-white/60 text-xs uppercase tracking-widest mb-4 font-semibold">This month's snapshot</p>
                <div className="space-y-3 mb-6">
                  {[
                    { emoji: "🍜", name: "Team Lunch", cat: "Food", amt: "$48.00" },
                    { emoji: "✈️", name: "Flight to Delhi", cat: "Travel", amt: "$220.00" },
                    { emoji: "⚡", name: "AWS Bill", cat: "Utilities", amt: "$35.50" },
                    { emoji: "📣", name: "Google Ads", cat: "Marketing", amt: "$150.00" },
                  ].map((e) => (
                    <div key={e.name} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
                      <span className="text-xl">{e.emoji}</span>
                      <div className="flex-1">
                        <p className="text-white font-medium text-sm">{e.name}</p>
                        <p className="text-white/50 text-xs">{e.cat}</p>
                      </div>
                      <span className="font-mono text-white font-semibold text-sm">{e.amt}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-accent/30 border border-accent/40 rounded-xl px-4 py-3 flex justify-between items-center">
                  <span className="text-white/70 text-sm font-medium">Total</span>
                  <span className="font-display text-white text-xl font-bold">$453.50</span>
                </div>
                <div className="mt-3 text-center text-white/40 text-xs">≈ ₹37,840 INR · Live rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FEATURE STRIP ── */}
        <section className="bg-ink py-10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { img: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=200&q=80", title: "Smart Categories", desc: "7 built-in spending buckets" },
                { img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=200&q=80", title: "Live FX Rates", desc: "10 currencies via Frankfurter" },
                { img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&q=80", title: "Visual Breakdown", desc: "See where money goes" },
                { img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=200&q=80", title: "Saved Locally", desc: "No account, no cloud" },
              ].map((f) => (
                <div key={f.title} className="flex items-center gap-3">
                  <img src={f.img} alt={f.title} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                  <div>
                    <p className="text-white font-semibold text-sm">{f.title}</p>
                    <p className="text-white/50 text-xs mt-0.5">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DASHBOARD ── */}
        <main id="dashboard" className="max-w-7xl mx-auto px-6 sm:px-10 py-14 space-y-8">

          {/* Section header */}
          <div className="flex items-end justify-between">
            <div>
              <p className="text-muted text-sm font-medium uppercase tracking-widest mb-1">Your Dashboard</p>
              <h2 className="font-display text-4xl font-bold text-ink">Expense Overview</h2>
            </div>
            <button
              onClick={() => setFormOpen((o) => !o)}
              className={`btn-primary flex items-center gap-2 ${formOpen ? "bg-ink hover:bg-ink/90" : ""}`}
            >
              {formOpen ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Close Form
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Expense
                </>
              )}
            </button>
          </div>

          {/* Add form */}
          {formOpen && (
            <div className="card p-7 animate-fade-up">
              <h2 className="font-display text-2xl font-bold text-ink mb-6 flex items-center gap-3">
                <span>✏️</span> Add New Expense
              </h2>
              <AddExpenseForm onAdd={(data) => { addExpense(data); }} />
            </div>
          )}

          {/* Stats */}
          <StatsBar expenses={expenses} total={total} />

          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left panel */}
            <div className="lg:col-span-2 space-y-5">
              <div className="flex gap-1.5 bg-sand p-1.5 rounded-2xl w-fit">
                {[
                  { id: "expenses", label: "Expenses", icon: "📋" },
                  { id: "breakdown", label: "Breakdown", icon: "📊" },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-base font-semibold transition-all duration-200
                      ${tab === t.id ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"}`}
                  >
                    <span>{t.icon}</span>
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="card p-6 min-h-80">
                {tab === "expenses" ? (
                  <ExpenseList expenses={expenses} onDelete={deleteExpense} onClearAll={clearAll} />
                ) : (
                  <>
                    <h3 className="font-display text-2xl font-bold text-ink mb-6">
                      Spending by Category
                    </h3>
                    <CategoryBreakdown expenses={expenses} />
                  </>
                )}
              </div>
            </div>

            {/* Right panel */}
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="font-display text-2xl font-bold text-ink mb-5 flex items-center gap-2">
                  <span>💱</span> Currency Preview
                </h3>
                <CurrencyConverter totalUSD={total} />
              </div>

              {/* Image card 1 */}
              <div className="relative overflow-hidden rounded-2xl border border-sand h-44">
                <img
                  src="https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600&q=85"
                  alt="Finance"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent flex flex-col justify-end p-5">
                  <p className="font-display text-white text-lg font-bold leading-snug">
                    Track every rupee,<br />own your finances.
                  </p>
                  <p className="text-white/60 text-sm mt-1">Small habits, big results.</p>
                </div>
              </div>

              {/* Image card 2 */}
              <div className="relative overflow-hidden rounded-2xl border border-sand h-44">
                <img
                  src="https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?w=600&q=85"
                  alt="Savings"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent flex flex-col justify-end p-5">
                  <p className="font-display text-white text-lg font-bold leading-snug">
                    Save more,<br />stress less.
                  </p>
                  <p className="text-white/60 text-sm mt-1">Awareness is the first step.</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── HOW IT WORKS ── */}
          <section className="pt-8">
            <div className="text-center mb-10">
              <p className="text-muted text-sm font-medium uppercase tracking-widest mb-2">Simple as 1-2-3</p>
              <h2 className="font-display text-4xl font-bold text-ink">How it works</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  step: "01",
                  img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
                  title: "Log your expense",
                  desc: "Enter the name, amount, and pick a category. Add a note if you want context.",
                },
                {
                  step: "02",
                  img: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=400&q=80",
                  title: "See the breakdown",
                  desc: "Visual bars show exactly where your money is going across all categories.",
                },
                {
                  step: "03",
                  img: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=400&q=80",
                  title: "Convert & compare",
                  desc: "Pick any currency and see your total converted live using real exchange rates.",
                },
              ].map((step) => (
                <div key={step.step} className="card overflow-hidden group">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={step.img}
                      alt={step.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-accent text-white font-display font-bold text-sm px-3 py-1.5 rounded-lg">
                      {step.step}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-bold text-ink mb-2">{step.title}</h3>
                    <p className="text-muted text-base leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </main>

        {/* ── FOOTER ── */}
        <footer className="border-t border-sand mt-12">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">💸</span>
              <span className="font-display text-xl font-bold text-ink">Lucky Wagh</span>
            </div>
            <p className="text-sm text-muted text-center">
              Built with <span className="text-accent">♥</span> Lucky Wagh ·{" "}
              My Finance Tracker{" "}
              
              
            </p>
            <p className="text-xs text-warm">© 2025 Lucky Wagh</p>
          </div>
        </footer>

      </div>
    </>
  );
}