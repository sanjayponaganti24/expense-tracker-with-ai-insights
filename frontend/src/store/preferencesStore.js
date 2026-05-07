import { create } from "zustand";
import { persist } from "zustand/middleware";

export const usePreferencesStore = create(
  persist(
    (set) => ({
      expenseLimit: null, // number | null
      savingsTargetRate: 0.45, // 0..1

      setExpenseLimit: (value) => {
        const numberValue = value === null ? null : Number(value);
        if (numberValue !== null && (!Number.isFinite(numberValue) || numberValue < 0)) return;
        set({ expenseLimit: numberValue });
      },

      setSavingsTargetRate: (value) => {
        const numberValue = Number(value);
        if (!Number.isFinite(numberValue)) return;
        const clamped = Math.max(0, Math.min(1, numberValue));
        set({ savingsTargetRate: clamped });
      },
    }),
    {
      name: "expense-tracker-preferences",
      partialize: (state) => ({
        expenseLimit: state.expenseLimit,
        savingsTargetRate: state.savingsTargetRate,
      }),
    },
  ),
);

