import { redirectIfAuthed } from "@/lib/auth-guard";
import Register from "@/pages/auth/Register";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/register")({
  beforeLoad: redirectIfAuthed,
  head: () => ({
    meta: [
      {
        title: "Register | Hisab Kitab",
      },
    ],
  }),
  component: Register,
});
