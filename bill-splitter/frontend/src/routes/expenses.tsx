import { requireAuth } from "@/lib/auth-guard";
import Expenses from "@/pages/expenses/Expenses";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/expenses")({
  beforeLoad: requireAuth,
  head: () => ({
    meta: [
      {
        title: "Expenses | Hisab Kitab",
      },
    ],
  }),
  component: Expenses,
});
