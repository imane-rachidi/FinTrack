import api from "./axiosConfig";

export const getBudgets = (month, year) =>
  api.get(`/budgets?month=${month}&year=${year}`);

export const setBudget = (budgetData) =>
  api.post("/budgets", budgetData);
