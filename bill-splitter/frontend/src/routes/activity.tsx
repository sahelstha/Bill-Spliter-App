import { requireAuth } from "@/lib/auth-guard";
import Activity from "@/pages/activities/Activity";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/activity")({
  beforeLoad: requireAuth,
  head: () => ({
    meta: [
      {
        title: "Activity | Hisab Kitab",
      },
    ],
  }),
  component: Activity,
});
