import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Controller } from "react-hook-form";
import type { ExpenseSelectFieldsProps } from "@/types/expense";

const ExpenseSelectFields = ({
  control,
  errors,
  categories,
  members,
  currentUserId,
}: ExpenseSelectFieldsProps) => {
  return (
    <div className="flex flex-wrap gap-4">
      <div className="grid gap-2">
        <Label>Category *</Label>
        <Controller
          name="category"
          control={control}
          render={({ field }) => {
            const selectedCategory = categories?.find(
              (c) => c.id === field.value,
            );
            return (
              <Select
                value={String(field.value || "")}
                onValueChange={(val) => field.onChange(Number(val))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a category">
                    {selectedCategory
                      ? selectedCategory.category_name
                      : undefined}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {categories?.map((c) => (
                    <SelectItem key={c.id} value={String(c.id)}>
                      {c.category_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            );
          }}
        />
        {errors.category && (
          <p className="text-red-500 text-sm">{errors.category.message}</p>
        )}
      </div>

      <div className="grid gap-2">
        <Label>Paid by</Label>
        <Controller
          name="paid_by"
          control={control}
          defaultValue={currentUserId}
          render={({ field }) => {
            const selectedMember = members?.find(
              (m) => m.user_id === field.value,
            );
            return (
              <Select
                onValueChange={(val) => field.onChange(Number(val))}
                defaultValue={String(currentUserId)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Who paid?">
                    {selectedMember
                      ? `${selectedMember.first_name} ${selectedMember.last_name}`
                      : undefined}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {members?.map((m) => (
                    <SelectItem key={m.user_id} value={String(m.user_id)}>
                      {m.first_name} {m.last_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            );
          }}
        />
      </div>

      <div className="grid gap-2">
        <Label>Split type</Label>
        <Controller
          name="split_type"
          control={control}
          defaultValue="equal"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="equal">Equal</SelectItem>
                <SelectItem value="exact">Exact amount</SelectItem>
                <SelectItem value="percentage">Percentage</SelectItem>
              </SelectContent>
            </Select>
          )}
        />
      </div>
    </div>
  );
};

export default ExpenseSelectFields;
