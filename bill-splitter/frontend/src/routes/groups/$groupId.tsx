import { requireAuth } from "@/lib/auth-guard";
import GroupDetail from "@/pages/groups/GroupDetail";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/groups/$groupId")({
  beforeLoad: requireAuth,
  head: () => ({
    meta: [
      {
        title: "Group Detail | Hisab Kitab",
      },
    ],
  }),
  component: GroupDetail,
});
