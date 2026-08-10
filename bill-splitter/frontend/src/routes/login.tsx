import { redirectIfAuthed } from "@/lib/auth-guard";
import Login from "@/pages/auth/Login";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/login")({
  beforeLoad: redirectIfAuthed,
  head: () => ({
    meta: [
      {
        title: "Login | Hisab Kitab",
      },
    ],
  }),
  component: Login,
});
