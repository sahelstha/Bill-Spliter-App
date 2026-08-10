import type { Control, FieldErrors } from "react-hook-form";

export interface ExpenseSplit {
  id: number;
  user: number;
  amount_owed: string;
}

export interface Expense {
  id: number;
  group: number;
  description: string;
  amount: string;
  category: number | null;
  paid_by: number;
  created_by: number;
  split_type: "equal" | "exact" | "percentage";
  splits: ExpenseSplit[];
  created_at: string;
  updated_at: string;
}

export interface SplitInput {
  user_id: number;
  amount?: number;
  percentage?: number;
}

export interface CreateExpenseRequest {
  group: number;
  description: string;
  amount: number;
  category: number | null;
  paid_by: number;
  split_type: "equal" | "exact" | "percentage";
  splits_list: SplitInput[];
}

export type UpdateExpenseRequest = Partial<CreateExpenseRequest>;

export interface AddExpenseDialogProps {
  groupId: string;
}

export interface SplitEntry {
  user_id: number;
  name: string;
  inclueded: boolean;
  amount: string;
  percentage: string;
}

export type ExpenseFormFields = {
  description: string;
  amount: number;
  category: number;
  paid_by: number;
  split_type: "equal" | "exact" | "percentage";
};

interface Category {
  id: number;
  category_name: string;
}

interface GroupMember {
  user_id: number;
  first_name: string;
  last_name: string;
}

export interface ExpenseSelectFieldsProps {
  control: Control<ExpenseFormFields>;
  errors: FieldErrors<ExpenseFormFields>;
  categories?: Category[];
  members?: GroupMember[];
  currentUserId?: number;
}

export interface ExpensesTabProps {
  groupId: string;
}
