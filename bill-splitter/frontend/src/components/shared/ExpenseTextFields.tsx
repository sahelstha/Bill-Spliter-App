import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { ExpenseFormFields } from "@/types/expense";

interface ExpenseTextFieldProps {
  register: UseFormRegister<ExpenseFormFields>;
  errors: FieldErrors<ExpenseFormFields>;
}

const ExpenseTextFields = ({ register, errors }: ExpenseTextFieldProps) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-2">
        <Label>Description *</Label>
        <Input
          id="description"
          placeholder="Trip Destination"
          {...register("description")}
        />
        {errors.description && (
          <p className="text-red-500 text-sm">{errors.description.message}</p>
        )}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="amount">Amount *</Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          placeholder="0.00"
          className="w-[50%]"
          {...register("amount", { valueAsNumber: true })}
        />
        {errors.amount && (
          <p className="text-red-500 text-sm">{errors.amount.message}</p>
        )}
      </div>
    </div>
  );
};

export default ExpenseTextFields;
