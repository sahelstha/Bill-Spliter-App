import { useProfile } from "@/hooks/useAuth";
import { useCategories } from "@/hooks/useCategories";
import { useCreateExpense, useUpdateExpense } from "@/hooks/useExpenses";
import { useGroupMembers } from "@/hooks/useGroups";
import { createExpenseSchema } from "@/schemas/formSchema";
import type {
  CreateExpenseRequest,
  Expense,
  ExpenseFormFields,
  SplitEntry,
  SplitInput,
} from "@/types/expense";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { getErrorMessage } from "./handleErrorMessage";
import { Button } from "@/components/ui/button";
import { Plus, Edit } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import ExpenseTextFields from "./ExpenseTextFields";
import ExpenseSelectFields from "./ExpenseSelectFields";

interface ExpenseFormDialogProps {
  groupId: string;
  expense?: Expense;
}

const AddExpenseDialog = ({ groupId, expense }: ExpenseFormDialogProps) => {
  const isEdit = expense !== undefined;

  const [open, setOpen] = useState(false);
  const [splitEntries, setSplitEntries] = useState<SplitEntry[]>([]);
  const [splitError, setSplitError] = useState("");
  const [formError, setFormError] = useState("");

  const { data: members } = useGroupMembers(groupId);
  const { data: categories } = useCategories();
  const { data: currentUser } = useProfile();

  const { mutate: createExpense, isPending: isCreating } =
    useCreateExpense(groupId);
  const { mutate: updateExpense, isPending: isUpdating } =
    useUpdateExpense(groupId);
  const isPending = isEdit ? isUpdating : isCreating;

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors },
  } = useForm<ExpenseFormFields>({
    resolver: zodResolver(createExpenseSchema),
    defaultValues: isEdit
      ? {
          description: expense!.description,
          amount: Number(expense!.amount),
          category: expense!.category ?? undefined,
          paid_by: expense!.paid_by,
          split_type: expense!.split_type,
        }
      : { split_type: "equal", paid_by: currentUser?.id },
  });

  const splitType = watch("split_type");
  const totalAmount = watch("amount");

  useEffect(() => {
    if (!members) return;

    if (isEdit && expense) {
      const total = Number(expense.amount);
      setSplitEntries(
        members.map((m) => {
          const existing = expense.splits.find((s) => s.user === m.user_id);

          const owed = existing ? Number(existing.amount_owed) : 0;
          return {
            user_id: m.user_id,
            name: `${m.first_name} ${m.last_name}`,
            inclueded: !!existing,
            amount: existing ? String(owed) : "",
            percentage: existing ? ((owed / total) * 100).toFixed(2) : "",
          };
        }),
      );
    } else {
      setSplitEntries(
        members.map((m) => ({
          user_id: m.user_id,
          name: `${m.first_name} ${m.last_name}`,
          inclueded: true,
          amount: "",
          percentage: "",
        })),
      );
    }
  }, [members, isEdit, expense]);

  const toggleIncluded = (userId: number) => {
    setSplitError("");
    setSplitEntries((prev) =>
      prev.map((s) =>
        s.user_id === userId ? { ...s, inclueded: !s.inclueded } : s,
      ),
    );
  };

  const updateSplitValue = (
    userId: number,
    field: "amount" | "percentage",
    value: string,
  ) => {
    setSplitEntries((prev) =>
      prev.map((s) => (s.user_id === userId ? { ...s, [field]: value } : s)),
    );
  };

  const buildSplitsList = (): SplitInput[] | null => {
    const included = splitEntries.filter((s) => s.inclueded);

    if (included.length === 0) {
      setSplitError("Select at least one participant.");
      return null;
    }

    if (splitType === "equal") {
      setSplitError("");
      return included.map((s) => ({ user_id: s.user_id }));
    }

    if (splitType === "exact") {
      const sum = included.reduce((acc, s) => acc + (Number(s.amount) || 0), 0);
      if (Math.abs(sum - Number(totalAmount)) > 0.01) {
        setSplitError(
          `Amounts must sum to $${Number(totalAmount).toFixed(2)}. Currently: $${sum.toFixed(2)}`,
        );
        return null;
      }
      setSplitError("");
      return included.map((s) => ({
        user_id: s.user_id,
        amount: Number(s.amount),
      }));
    }

    const sum = included.reduce(
      (acc, s) => acc + (Number(s.percentage) || 0),
      0,
    );
    if (Math.abs(sum - 100) > 0.01) {
      setSplitError(
        `Percentages must sum to 100. Currently: ${sum.toFixed(2)}`,
      );
      return null;
    }
    setSplitError("");
    return included.map((s) => ({
      user_id: s.user_id,
      percentage: Number(s.percentage),
    }));
  };

  const onSubmit = (formData: ExpenseFormFields) => {
    setFormError("");
    const splits_list = buildSplitsList();
    if (!splits_list) return;

    const payload: CreateExpenseRequest = {
      group: Number(groupId),
      description: formData.description,
      amount: formData.amount,
      category: formData.category,
      paid_by: formData.paid_by,
      split_type: formData.split_type,
      splits_list,
    };

    const onSuccess = () => {
      if (!isEdit) reset();
      setOpen(false);
    };
    const onError = (error: unknown) =>
      setFormError(
        getErrorMessage(
          error,
          `Failed to ${isEdit ? "update" : "create"} expense.`,
        ),
      );

    if (isEdit) {
      updateExpense({ id: expense.id, data: payload }, { onSuccess, onError });
    } else {
      createExpense(payload, { onSuccess, onError });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          isEdit ? (
            <button className="rounded-lg p-2 text-gray-300 transition hover:bg-blue-50 hover:text-blue-500">
              <Edit className="h-4 w-4" />
            </button>
          ) : (
            <Button variant="hisab_kitab_btn" className="px-5 py-5">
              <Plus className="h-4 w-4 mr-1" />
              Add expense
            </Button>
          )
        }
      />

      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Edit expense" : "Add an expense"}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5 mt-2"
        >
          <ExpenseTextFields register={register} errors={errors} />
          <hr />

          <ExpenseSelectFields
            control={control}
            errors={errors}
            categories={categories}
            members={members}
            currentUserId={currentUser?.id}
          />
          <hr />

          <div className="grid gap-2">
            <Label>Split between</Label>
            <div className="flex flex-col gap-2 border rounded-lg p-3">
              {splitEntries.map((entry) => (
                <div key={entry.user_id} className="flex items-center gap-3">
                  <Checkbox
                    checked={entry.inclueded}
                    onCheckedChange={() => toggleIncluded(entry.user_id)}
                  />
                  <span className="flex-1 text-sm">{entry.name}</span>

                  {entry.inclueded && splitType === "exact" && (
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      className="w-24"
                      value={entry.amount}
                      onChange={(e) =>
                        updateSplitValue(
                          entry.user_id,
                          "amount",
                          e.target.value,
                        )
                      }
                    />
                  )}

                  {entry.inclueded && splitType === "percentage" && (
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="%"
                      className="w-20"
                      value={entry.percentage}
                      onChange={(e) =>
                        updateSplitValue(
                          entry.user_id,
                          "percentage",
                          e.target.value,
                        )
                      }
                    />
                  )}
                </div>
              ))}
            </div>
            {splitError && <p className="text-red-500 text-sm">{splitError}</p>}
          </div>

          {formError && <p className="text-red-500 text-sm">{formError}</p>}

          <Button
            variant="hisab_kitab_btn"
            className="p-5"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "Saving..." : isEdit ? "Save changes" : "Add expense"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddExpenseDialog;
