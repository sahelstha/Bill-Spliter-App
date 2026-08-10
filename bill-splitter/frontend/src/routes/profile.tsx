import { requireAuth } from "@/lib/auth-guard";
import Profile from "@/pages/profile/Profile";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/profile")({
  beforeLoad: requireAuth,
  head: () => ({
    meta: [
      {
        title: "Profile | Hisab Kitab",
      },
    ],
  }),
  component: Profile,
});
