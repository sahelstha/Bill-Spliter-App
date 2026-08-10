import { requireAuth } from "@/lib/auth-guard";
import home from "@/pages/Dashboard";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({
  beforeLoad: requireAuth,
  head: () => ({
    meta: [
      {
        title: "Dashboard | Hisab Kitab",
      },
    ],
  }),
  component: home,
});
