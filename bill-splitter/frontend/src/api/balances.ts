import type { MemberBalance, SuggestedSettlement } from "@/types/balance";
import api from "./api";

export const fetchGroupBalance = async (
  groupId: string,
): Promise<MemberBalance[]> => {
  const { data } = await api.get(`api/balances/${groupId}/net/`);
  return data;
};

export const fetchSimplifiedDebts = async (
  groupId: string,
): Promise<SuggestedSettlement[]> => {
  const { data } = await api.get(`api/balances/${groupId}/simply/`);
  return data;
};
