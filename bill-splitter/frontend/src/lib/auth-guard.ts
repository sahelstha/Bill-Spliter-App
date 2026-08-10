import { fetchProfile } from "@/api/auth";
import { queryClient } from "@/routes/__root";
import { redirect } from "@tanstack/react-router";

export const requireAuth = async () => {
  try {
    await queryClient.fetchQuery({
      queryKey: ["profile"],
      queryFn: fetchProfile,
      staleTime: 60 * 1000 * 5,
    });
  } catch {
    throw redirect({ to: "/login" });
  }
};

export const redirectIfAuthed = async () => {
  try {
    await queryClient.fetchQuery({
      queryKey: ["profile"],
      queryFn: fetchProfile,
      staleTime: 60 * 1000 * 5,
    });
  } catch {
    return;
  }

  throw redirect({ to: "/dashboard" });
};
