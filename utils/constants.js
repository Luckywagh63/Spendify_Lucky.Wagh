export const CATEGORIES = [
  {
    id: "food",
    label: "Food & Dining",
    emoji: "🍜",
    color: "bg-orange-100 text-orange-700 border-orange-200",
    dot: "bg-orange-400",
    chart: "#fb923c",
  },
  {
    id: "travel",
    label: "Travel",
    emoji: "✈️",
    color: "bg-blue-100 text-blue-700 border-blue-200",
    dot: "bg-blue-400",
    chart: "#60a5fa",
  },
  {
    id: "marketing",
    label: "Marketing",
    emoji: "📣",
    color: "bg-purple-100 text-purple-700 border-purple-200",
    dot: "bg-purple-400",
    chart: "#c084fc",
  },
  {
    id: "utilities",
    label: "Utilities",
    emoji: "⚡",
    color: "bg-yellow-100 text-yellow-700 border-yellow-200",
    dot: "bg-yellow-400",
    chart: "#facc15",
  },
  {
    id: "shopping",
    label: "Shopping",
    emoji: "🛍️",
    color: "bg-pink-100 text-pink-700 border-pink-200",
    dot: "bg-pink-400",
    chart: "#f472b6",
  },
  {
    id: "health",
    label: "Health",
    emoji: "💊",
    color: "bg-green-100 text-green-700 border-green-200",
    dot: "bg-green-400",
    chart: "#4ade80",
  },
  {
    id: "other",
    label: "Other",
    emoji: "📦",
    color: "bg-gray-100 text-gray-700 border-gray-200",
    dot: "bg-gray-400",
    chart: "#94a3b8",
  },
];

export const CURRENCIES = [
  { code: "USD", symbol: "$", flag: "🇺🇸", label: "US Dollar" },
  { code: "EUR", symbol: "€", flag: "🇪🇺", label: "Euro" },
  { code: "GBP", symbol: "£", flag: "🇬🇧", label: "British Pound" },
  { code: "INR", symbol: "₹", flag: "🇮🇳", label: "Indian Rupee" },
  { code: "JPY", symbol: "¥", flag: "🇯🇵", label: "Japanese Yen" },
  { code: "CAD", symbol: "CA$", flag: "🇨🇦", label: "Canadian Dollar" },
  { code: "AUD", symbol: "A$", flag: "🇦🇺", label: "Australian Dollar" },
  { code: "CHF", symbol: "Fr", flag: "🇨🇭", label: "Swiss Franc" },
  { code: "SGD", symbol: "S$", flag: "🇸🇬", label: "Singapore Dollar" },
  { code: "AED", symbol: "د.إ", flag: "🇦🇪", label: "UAE Dirham" },
];

export function getCategoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}

export function formatAmount(amount, symbol = "$") {
  return `${symbol}${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function generateId() {
  return `exp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export function groupByCategory(expenses) {
  const map = {};
  for (const exp of expenses) {
    map[exp.category] = (map[exp.category] || 0) + Number(exp.amount);
  }
  return map;
}
