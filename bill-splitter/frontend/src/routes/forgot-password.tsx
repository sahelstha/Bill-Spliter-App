import { Alert, AlertDescription } from "@/components/ui/alert";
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

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useRequestPasswordReset } from "@/hooks/useAuth";

export const Route = createFileRoute("/forgot-password")({
  component: RouteComponent,
  head: () => ({
    meta: [
      {
        title: "Forgot Password | Hisab Kitab",
      },
    ],
  }),
});

function RouteComponent() {
  const [email, setEmail] = useState("");

  const mutation = useRequestPasswordReset();

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <CardTitle>Forgot Password</CardTitle>
          <CardDescription>
            Enter your email address and we'll send you a password reset link.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              mutation.mutate(email);
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                className="w-full p-3 border rounded-md"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              variant="hisab_kitab_btn"
              className="w-full p-5"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Sending..." : "Send Reset Link"}
            </Button>
          </form>

          {mutation.isSuccess && (
            <Alert className="mt-4">
              <AlertDescription>
                Check your email for a password reset link.
              </AlertDescription>
            </Alert>
          )}

          {mutation.isError && (
            <Alert variant="destructive" className="mt-4">
              <AlertDescription>
                Something went wrong. Please try again.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
