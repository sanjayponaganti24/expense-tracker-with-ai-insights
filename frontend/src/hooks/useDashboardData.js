import { useCallback, useEffect, useState } from "react";
import { getExpenses, getIncomes, getSavings } from "../api/endpoints";
import { useAuthStore } from "../store/authStore";

const getErrorMessage = (error) => {
  const message =
    error?.response?.data?.message ??
    error?.response?.data?.error ??
    error?.message ??
    "Failed to load dashboard data";
  return typeof message === "string" ? message : "Failed to load dashboard data";
};

export const useDashboardData = ({ pollMs = 10000 } = {}) => {
  const token = useAuthStore((s) => s.token);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [savings, setSavings] = useState({
    totalIncome: 0,
    totalExpense: 0,
    totalSavings: 0,
  });

  const refresh = useCallback(async () => {
    if (!token) return;
    setError(null);
    setLoading(true);
    try {
      const [nextExpenses, nextIncomes, nextSavings] = await Promise.all([
        getExpenses(),
        getIncomes(),
        getSavings(),
      ]);
      setExpenses(Array.isArray(nextExpenses) ? nextExpenses : []);
      setIncomes(Array.isArray(nextIncomes) ? nextIncomes : []);
      setSavings(nextSavings ?? { totalIncome: 0, totalExpense: 0, totalSavings: 0 });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      refresh();
    }, 0);
    return () => clearTimeout(timeoutId);
  }, [refresh]);

  useEffect(() => {
    if (!token) return undefined;
    if (!pollMs) return undefined;

    const intervalId = setInterval(() => {
      refresh();
    }, pollMs);
    return () => clearInterval(intervalId);
  }, [pollMs, refresh, token]);

  return { loading, error, expenses, incomes, savings, refresh };
};
