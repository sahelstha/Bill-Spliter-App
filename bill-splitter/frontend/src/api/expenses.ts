import type {
  CreateExpenseRequest,
  Expense,
  UpdateExpenseRequest,
} from "@/types/expense";
import api from "./api";

export const fetchExpenses = async (groupId?: string): Promise<Expense[]> => {
  const url = groupId ? `api/expenses/?group=${groupId}` : `api/expenses/`;
  const { data } = await api.get(url);

  return data;
};

export const createExpense = async (
  expenseData: CreateExpenseRequest,
): Promise<Expense> => {
  const { data } = await api.post("api/expenses/", expenseData);
  return data;
};

export const updateExpense = async (
  expenseId: number,
  expenseData: UpdateExpenseRequest,
): Promise<Expense> => {
  const { data } = await api.patch(`api/expenses/${expenseId}/`, expenseData);
  return data;
};
