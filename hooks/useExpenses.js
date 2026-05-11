import { useState, useEffect } from "react";
import { generateId } from "../utils/constants";

const STORAGE_KEY = "expense_tracker_data";

export function useExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setExpenses(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses, loaded]);

  function addExpense({ name, amount, category, date, note }) {
    const expense = {
      id: generateId(),
      name: name.trim(),
      amount: parseFloat(amount),
      category,
      date: date || new Date().toISOString().split("T")[0],
      note: note?.trim() || "",
      createdAt: Date.now(),
    };
    setExpenses((prev) => [expense, ...prev]);
    return expense;
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  function clearAll() {
    setExpenses([]);
  }

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  return { expenses, addExpense, deleteExpense, clearAll, total, loaded };
}
