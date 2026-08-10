import { type UpdateExpenseRequest } from "./../types/expense";
import { createExpense, fetchExpenses, updateExpense } from "@/api/expenses";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useExpenses = (groupId?: string) => {
  return useQuery({
    queryKey: ["expenses", groupId],
    queryFn: () => fetchExpenses(groupId),
  });
};

export const useCreateExpense = (groupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createExpense,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses", groupId] });
      queryClient.invalidateQueries({ queryKey: ["balances", groupId] });
    },
  });
};

export const useUpdateExpense = (groupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateExpenseRequest }) =>
      updateExpense(id, data),

    onSuccess: () => {
      toast.success("Expense updated successfully.");
      queryClient.invalidateQueries({ queryKey: ["expenses", groupId] });
      queryClient.invalidateQueries({ queryKey: ["balances", groupId] });
    },
  });
};
