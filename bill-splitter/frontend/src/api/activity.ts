import type { ActivityEntry } from "@/types/activity";
import api from "./api";

export const fetchActivity = async (
  groupId?: string,
): Promise<ActivityEntry[]> => {
  const url = groupId ? `api/activity/?group=${groupId}` : `api/activity/`;
  const { data } = await api.get(url);
  return data;
};
