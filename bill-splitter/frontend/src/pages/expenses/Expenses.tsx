import MenuBar from "@/components/shared/MenuBar";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useProfile } from "@/hooks/useAuth";
import { useExpenses } from "@/hooks/useExpenses";

const Expenses = () => {
  const { data: expenses, isLoading, isError } = useExpenses();
  const { data: currentUser } = useProfile();

  if (isLoading)
    return <p className="text-slate-500 m-6 sm:m-12">Loading expenses...</p>;
  if (isError)
    return <p className="text-red-500 m-6 sm:m-12">Failed to load expenses.</p>;

  return (
    <SidebarProvider>
      <MenuBar />

      <SidebarInset>
        <header className="flex items-center gap-3 border-b px-4 py-3 md:hidden">
          <SidebarTrigger />
          <p className="font-medium">All expenses</p>
        </header>

        <main className="flex-1 px-4 sm:px-6">
          <div className="mx-auto w-full max-w-4xl space-y-3 py-4">
            <div className="mb-5 sm:mb-7">
              <p className="text-2xl sm:text-3xl font-semibold mt-6 sm:mt-10">
                All expenses
              </p>
              <p className="font-medium text-sm text-slate-500">
                Total expenses you have till now: {expenses?.length} expenses
              </p>
            </div>

            {!expenses ||
              (expenses.length === 0 && (
                <p className="text-slate-500">
                  No expenses yet. Add one to get started.
                </p>
              ))}
            <ScrollArea className="h-[70vh] sm:h-180 rounded-md border p-3 sm:p-4">
              {expenses?.map((expense) => {
                const yourSplit = expense.splits.find(
                  (s) => s.user === currentUser?.id,
                );

                return (
                  <Card
                    key={expense.id}
                    className="flex flex-row flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm mx-1 mt-5"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-gray-900 truncate">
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
                    </div>
                  </Card>
                );
              })}
            </ScrollArea>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Expenses;
