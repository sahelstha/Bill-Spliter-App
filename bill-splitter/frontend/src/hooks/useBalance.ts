import { fetchGroupBalance, fetchSimplifiedDebts } from "./../api/balances";
import { useQuery } from "@tanstack/react-query";

export const useGroupBalances = (groupId: string) => {
  return useQuery({
    queryKey: ["balances", groupId],
    queryFn: () => fetchGroupBalance(groupId),
  });
};

export const useSimplifiedDebts = (groupId: string) => {
  return useQuery({
    queryKey: ["simplify", groupId],
    queryFn: () => fetchSimplifiedDebts(groupId),
  });
};
