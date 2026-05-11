import { useState } from "react";
import { CURRENCIES, formatAmount } from "../utils/constants";
import { useCurrencyRate } from "../hooks/useCurrencyRate";

export default function CurrencyConverter({ totalUSD }) {
  const [target, setTarget] = useState("INR");
  const { rate, loading, error, lastUpdated, refetch } = useCurrencyRate("USD", target);

  const targetCurrency = CURRENCIES.find((c) => c.code === target);
  const converted = rate ? totalUSD * rate : null;

  const lastUpdatedStr = lastUpdated
    ? lastUpdated.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
    : null;

  return (
    <div className="space-y-4">
      <div className="bg-ink rounded-2xl p-5 text-cream">
        <p className="text-xs text-warm mb-1.5 uppercase tracking-widest font-semibold">Total Spent (USD)</p>
        <p className="font-display text-4xl font-bold tracking-tight">
          {formatAmount(totalUSD, "$")}
          <span className="text-base text-warm font-body font-normal ml-2">USD</span>
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-muted mb-2 uppercase tracking-wide">
          Convert to
        </label>
        <select
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="input-base appearance-none cursor-pointer"
        >
          {CURRENCIES.filter((c) => c.code !== "USD").map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.code} — {c.label}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-accent/10 border border-accent/20 rounded-2xl p-5">
        {loading ? (
          <div className="flex items-center gap-2 text-muted">
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span className="text-base">Fetching live rate…</span>
          </div>
        ) : error ? (
          <div className="flex items-center justify-between">
            <p className="text-danger text-base">{error}</p>
            <button onClick={refetch} className="btn-ghost text-sm">Retry</button>
          </div>
        ) : (
          <>
            <p className="text-xs text-accent-dark mb-1.5 uppercase tracking-widest font-semibold">≈ Estimated Value</p>
            <p className="font-display text-3xl font-bold text-accent-dark">
              {targetCurrency?.symbol}
              {converted?.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span className="text-base font-body font-normal ml-2 text-accent">{target}</span>
            </p>
            <p className="text-sm text-muted mt-2">
              1 USD = {rate?.toFixed(4)} {target}
              {lastUpdatedStr && ` · Updated ${lastUpdatedStr}`}
            </p>
          </>
        )}
      </div>

      <button
        onClick={refetch}
        disabled={loading}
        className="btn-ghost w-full flex items-center justify-center gap-2 text-muted border border-sand rounded-xl py-2.5"
      >
        <svg className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4 4v5h5M20 20v-5h-5M4 9a9 9 0 0114.13-3.36M20 15A9 9 0 015.87 18.36" />
        </svg>
        Refresh Live Rate
      </button>
    </div>
  );
}