import { Card } from "@/components/ui/card";

import { useProfile } from "@/hooks/useAuth";
import { useExpenses } from "@/hooks/useExpenses";

import AddExpenseDialog from "@/components/shared/AddExpenseDialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ExpensesTabProps } from "@/types/expense";

const ExpensesTab = ({ groupId }: ExpensesTabProps) => {
  const { data: expenses, isLoading, isError } = useExpenses(groupId);
  const { data: currentUser } = useProfile();

  if (isLoading) return <p className="text-slate-500">Loading expenses...</p>;
  if (isError) return <p className="text-red-500">Failed to load expenses.</p>;
  if (!expenses || expenses.length === 0) {
    return (
      <p className="text-slate-500">No expenses yet. Add one to get started.</p>
    );
  }

  return (
    <div className="space-y-3">
      <ScrollArea className="h-100 rounded-md border p-4">
        {expenses.map((expense) => {
          const yourSplit = expense.splits.find(
            (s) => s.user === currentUser?.id,
          );

          return (
            <Card
              key={expense.id}
              className="flex flex-row items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm mx-5 mt-5"
            >
              <div className="flex items-center gap-4">
                <div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {expense.description}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {expense.split_type} split
                  </p>
                </div>
              </div>
              <div>{new Date(expense.created_at).toLocaleString()}</div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">
                    ${Number(expense.amount).toFixed(2)}
                  </p>
                  {yourSplit && (
                    <p className="text-sm text-gray-500">
                      you owe ${Number(yourSplit.amount_owed).toFixed(2)}
                    </p>
                  )}
                </div>

                <div>
                  {(expense.created_by === currentUser?.id ||
                    expense.paid_by === currentUser?.id) && (
                    <AddExpenseDialog groupId={groupId} expense={expense} />
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </ScrollArea>
    </div>
  );
};

export default ExpensesTab;
