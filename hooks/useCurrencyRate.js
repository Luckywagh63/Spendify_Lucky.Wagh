import { useState, useEffect, useCallback } from "react";

export function useCurrencyRate(baseCurrency = "USD", targetCurrency = "EUR") {
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchRate = useCallback(async () => {
    if (baseCurrency === targetCurrency) {
      setRate(1);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://api.frankfurter.app/latest?from=${baseCurrency}&to=${targetCurrency}`
      );
      if (!res.ok) throw new Error("Failed to fetch rate");
      const data = await res.json();
      setRate(data.rates[targetCurrency]);
      setLastUpdated(new Date());
    } catch (err) {
      setError("Could not fetch live rate");
      setRate(null);
    } finally {
      setLoading(false);
    }
  }, [baseCurrency, targetCurrency]);

  useEffect(() => {
    fetchRate();
  }, [fetchRate]);

  return { rate, loading, error, lastUpdated, refetch: fetchRate };
}
