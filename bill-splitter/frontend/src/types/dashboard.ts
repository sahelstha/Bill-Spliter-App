import type { ActivityEntry } from "./activity";
import type { Group } from "./group";

export interface DashboardData {
  you_are_owed: string;
  you_owe: string;
  net_balance: string;
  total_groups: number;
  groups: Group[];
  recent_activity: ActivityEntry[];
}
