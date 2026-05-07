import { api } from "./http";

export const loginUser = async ({ email, password }) => {
  const res = await api.post("/user-api/login", { email, password });
  return res.data;
};

export const logoutUser = async () => {
  const res = await api.get("/user-api/logout");
  return res.data;
};

export const registerUser = async (formData) => {
  const res = await api.post("/user-api/users", formData);
  return res.data;
};

export const addIncome = async ({ income }) => {
  const res = await api.post("/income-api/income", { income });
  return res.data;
};

export const getIncomes = async () => {
  const res = await api.get("/income-api/income");
  return res.data?.payload ?? [];
};

export const addExpense = async ({ expense, expenseCategory }) => {
  const res = await api.post("/expense-api/add-expense", { expense, expenseCategory });
  return res.data;
};

export const getExpenses = async () => {
  const res = await api.get("/expense-api/get-expense");
  return res.data?.payload ?? [];
};

export const getSavings = async () => {
  const res = await api.get("/savings-api/get-savings");
  return res.data?.payload ?? { totalIncome: 0, totalExpense: 0, totalSavings: 0 };
};

