import type { DashboardData } from "@/types/dashboard";
import api from "./api";

export const fetchDashboard = async (): Promise<DashboardData> => {
  const { data } = await api.get("api/balances/dashboard/");
  return data;
};
