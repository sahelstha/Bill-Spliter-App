import type { CreateSettlementRequest, Settlement } from "@/types/settlements";
import api from "./api";

export const fetchSettlements = async (
  groupId: string,
): Promise<Settlement[]> => {
  const { data } = await api.get(`api/settlement?group=${groupId}`);
  return data;
};

export const createSettlement = async (
  settlementData: CreateSettlementRequest,
): Promise<Settlement> => {
  const { data } = await api.post("api/settlement/", settlementData);
  return data;
};
