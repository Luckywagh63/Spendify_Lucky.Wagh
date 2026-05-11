<<<<<<< HEAD
# 💸 Spendly — Personal Expense Tracker

A clean, beautiful Next.js expense tracker with live currency conversion, category breakdowns, and localStorage persistence.

## ✨ Features

- **Add Expenses** — Name, amount, category, date, and optional note
- **7 Categories** — Food, Travel, Marketing, Utilities, Shopping, Health, Other
- **Live Totals** — Running total updates instantly
- **Category Breakdown** — Visual bar chart of spending by category
- **Live Currency Conversion** — Real-time rates via [Frankfurter.app](https://www.frankfurter.app) (no API key needed!)
- **10 Currencies** — USD, EUR, GBP, INR, JPY, CAD, AUD, CHF, SGD, AED
- **Search & Filter** — Filter expenses by category or search by name
- **Persistent Storage** — Saved to localStorage, survives page reloads
- **Stats Bar** — Total count, this month's spend, average, largest expense

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Open in browser
open http://localhost:3000
```

## 📁 File Structure

```
expense-tracker/
├── pages/
│   ├── _app.js               # App wrapper, global CSS
│   └── index.js              # Main page layout
├── components/
│   ├── AddExpenseForm.js     # Form to add new expense
│   ├── ExpenseCard.js        # Individual expense row
│   ├── ExpenseList.js        # List with search + filter
│   ├── CategoryBreakdown.js  # Spending bars by category
│   ├── CurrencyConverter.js  # Live FX conversion widget
│   └── StatsBar.js           # Quick stats grid
├── hooks/
│   ├── useExpenses.js        # Expense state + localStorage
│   └── useCurrencyRate.js    # Frankfurter API fetch
├── utils/
│   └── constants.js          # Categories, currencies, helpers
├── styles/
│   └── globals.css           # Tailwind + custom classes
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

## 🌐 API Used

**Frankfurter.app** — Free, no API key required  
Endpoint: `https://api.frankfurter.app/latest?from=USD&to=INR`

## 🎨 Tech Stack

- **Next.js 14** — React framework
- **Tailwind CSS** — Utility-first styling
- **Frankfurter API** — Live exchange rates
- **localStorage** — Client-side persistence
=======
# Spendify_Lucky.Wagh
>>>>>>> bbc873528ab671c5c618e9c47797bf12763b35bf
