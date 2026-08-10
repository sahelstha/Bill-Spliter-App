import { requireAuth } from "@/lib/auth-guard";
import Groups from "@/pages/groups/Groups";

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/groups/")({
  beforeLoad: requireAuth,
  head: () => ({
    meta: [
      {
        title: "Groups | Hisab Kitab",
      },
    ],
  }),
  component: Groups,
});
