import { fetchActivity } from "@/api/activity";
import { useQuery } from "@tanstack/react-query";

export const useActivity = (groupId?: string) => {
  return useQuery({
    queryKey: ["Activity", groupId],
    queryFn: () => fetchActivity(groupId),
  });
};
