import { confirmPasswordReset, validateResetToken } from "@/api/auth";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/reset-password/$token")({
  component: RouteComponent,
  head: () => ({
    meta: [
      {
        title: "Reset Password | Hisab Kitab",
      },
    ],
  }),
});

function RouteComponent() {
  const { token } = Route.useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const tokenCheck = useQuery({
    queryKey: ["validate-reset-token", token],
    queryFn: () => validateResetToken(token),
    retry: false,
  });

  const mutation = useMutation({
    mutationFn: confirmPasswordReset,
    onSuccess: () => {
      navigate({ to: "/login" });
    },
  });

  const onSubmitHandler = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirm) {
      alert("Passwords don't match");
      return;
    }

    mutation.mutate({ token, password });
  };

  if (tokenCheck.isLoading) return <p>Checking link...</p>;
  if (tokenCheck.isError) return <p>This reset link is invalid or expired.</p>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>
            Enter your new password below to regain access to your account.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={(e) => {
              onSubmitHandler(e);
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="password">New Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm">Confirm Password</Label>
              <Input
                id="confirm"
                type="password"
                placeholder="Confirm your new password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                minLength={8}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full p-5"
              variant="hisab_kitab_btn"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Resetting..." : "Reset Password"}
            </Button>
          </form>

          {mutation.isError && (
            <p style={{ color: "red" }}>
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {(mutation.error as any).response.data.password[0] ||
                "Invalid or expired reset link. Please request a new password reset link."}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
