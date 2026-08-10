import { getErrorMessage } from "@/components/shared/handleErrorMessage";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useProfile } from "@/hooks/useAuth";
import { useGroupMembers } from "@/hooks/useGroups";
import { useCreateSettlements, useSettlements } from "@/hooks/useSettlements";
import { createSettlementSchema } from "@/schemas/formSchema";
import type { CreateSettlementRequest } from "@/types/settlements";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

const PaymentsTab = ({ groupId }: { groupId: string }) => {
  const [open, setOpen] = useState(false);
  const [fromError, setFromError] = useState("");

  const { data: settlement, isLoading, isError } = useSettlements(groupId);

  const { data: members } = useGroupMembers(groupId);
  const { data: currentUser } = useProfile();
  const { mutate, isPending } = useCreateSettlements(groupId);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<{ paid_to: number; amount: number }>({
    resolver: zodResolver(createSettlementSchema),
  });

  const otherMembers = members?.filter((m) => m.user_id !== currentUser?.id);

  const onSubmit = (formData: { paid_to: number; amount: number }) => {
    setFromError("");
    const payload: CreateSettlementRequest = {
      group: Number(groupId),
      paid_to: formData.paid_to,
      amount: String(formData.amount),
    };

    mutate(payload, {
      onSuccess: () => {
        reset();
        setOpen(false);
      },
      onError: (error) => {
        setFromError(getErrorMessage(error, "Failed to record payment"));
        reset();
      },
    });
  };

  if (isLoading) return <p className="text-slate-500">Loading payments...</p>;
  if (isError) return <p className="text-red-500">Failed to load payments.</p>;

  return (
    <div className="space-y-4">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger>
          <Button variant="hisab_kitab_btn" className="p-3">
            <Plus className="h-4 w-4 mr-1" />
            Settle up
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Record a payment</DialogTitle>
          </DialogHeader>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 mt-2"
          >
            <div className="grid gap-2">
              <Label>Pay to</Label>
              <Controller
                name="paid_to"
                control={control}
                render={({ field }) => {
                  const selectedMember = otherMembers?.find(
                    (m) => m.user_id === field.value,
                  );

                  return (
                    <Select
                      value={String(field.value || "")}
                      onValueChange={(val) => field.onChange(Number(val))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a member">
                          {selectedMember
                            ? `${selectedMember.first_name} ${selectedMember.last_name}`
                            : undefined}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {otherMembers?.map((m) => (
                          <SelectItem key={m.user_id} value={String(m.user_id)}>
                            {m.first_name} {m.last_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  );
                }}
              />
              {errors.paid_to && (
                <p className="text-red-500 text-sm">{errors.paid_to.message}</p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                {...register("amount", { valueAsNumber: true })}
              />
              {errors.amount && (
                <p className="text-red-500 text-sm">{errors.amount.message}</p>
              )}
            </div>

            {fromError && <p className="text-red-500 text-sm">{fromError}</p>}

            <Button
              type="submit"
              variant="hisab_kitab_btn"
              disabled={isPending}
            >
              {isPending ? "Recording..." : "Record payment"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {settlement && settlement.length === 0 && (
        <p className="text-slate-500">No payments recorded yet.</p>
      )}
      <ScrollArea className="h-100 rounded-md border p-4">
        {settlement?.map((payment) => {
          const payer = members?.find((m) => m.user_id === payment.paid_by);
          const receiver = members?.find((m) => m.user_id === payment.paid_to);

          return (
            <Card
              key={payment.id}
              className="flex flex-row items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm mx-5 mt-5"
            >
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">
                      {payer?.first_name || "Someone"}
                    </span>
                    <span className="mx-1 text-gray-400">paid</span>
                    <span className="font-semibold">
                      {receiver?.first_name || "someone"}
                    </span>
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(payment.settled_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <p className="text-lg font-bold text-gray-900">
                ${Number(payment.amount).toFixed(2)}
              </p>
            </Card>
          );
        })}
      </ScrollArea>
    </div>
  );
};

export default PaymentsTab;
