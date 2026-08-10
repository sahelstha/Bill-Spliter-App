import { getErrorMessage } from "@/components/shared/handleErrorMessage";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useChangePassword } from "@/hooks/useAuth";
import { changePasswordSchema } from "@/schemas/formSchema";
import type { ChangePasswordRequest } from "@/types/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

const ChangePasswordForm = () => {
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const changePassword = useChangePassword();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordRequest>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onChangePassword = (formData: ChangePasswordRequest) => {
    setPasswordError("");
    setPasswordSuccess("");
    changePassword.mutate(formData, {
      onSuccess: () => {
        setPasswordSuccess("Password changed successfully.");
        reset();
      },
      onError: (error) =>
        setPasswordError(getErrorMessage(error, "Failed to change password.")),
    });
  };
  return (
    <div>
      <Card className="p-6">
        <p className="font-semibold mb-4 text-2xl">Change password</p>
        <form
          onSubmit={handleSubmit(onChangePassword)}
          className="flex flex-col gap-4"
        >
          <div className="grid gap-2">
            <Label htmlFor="current_password">Current password</Label>
            <Input
              id="current_password"
              type="password"
              className="h-10 shadow-sm"
              placeholder="••••••••"
              {...register("current_password")}
            />
            {errors.current_password && (
              <p className="text-red-500 text-sm">
                {errors.current_password.message}
              </p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="password">New password</Label>
            <Input
              id="password"
              className="h-10 shadow-sm"
              type="password"
              placeholder="••••••••"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="password2">Confirm new password</Label>
            <Input
              id="password2"
              type="password"
              placeholder="••••••••"
              className="h-10 shadow-sm"
              {...register("password2")}
            />
            {errors.password2 && (
              <p className="text-red-500 text-sm">{errors.password2.message}</p>
            )}
          </div>

          {passwordError && (
            <p className="text-red-500 text-sm">{passwordError}</p>
          )}
          {passwordSuccess && (
            <p className="text-green-600 text-sm">{passwordSuccess}</p>
          )}

          <Button
            variant="hisab_kitab_btn"
            type="submit"
            disabled={changePassword.isPending}
            className="p-5"
          >
            {changePassword.isPending ? "Updating..." : "Change password"}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default ChangePasswordForm;
