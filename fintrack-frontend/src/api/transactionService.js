import api from "./axiosConfig";

export const getTransactions = () =>
  api.get("/transactions");

export const addTransaction = (transaction) =>
  api.post("/transactions", transaction);

export const deleteTransaction = (id) =>
  api.delete(`/transactions/${id}`);
