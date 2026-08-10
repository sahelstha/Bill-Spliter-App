import { createSettlement, fetchSettlements } from "@/api/settlements";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useSettlements = (groupId: string) => {
  return useQuery({
    queryKey: ["Settlements", groupId],
    queryFn: () => fetchSettlements(groupId),
  });
};

export const useCreateSettlements = (groupId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSettlement,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Settlements", groupId] });
      queryClient.invalidateQueries({ queryKey: ["balances", groupId] });
      queryClient.invalidateQueries({ queryKey: ["simplify", groupId] });
    },
  });
};
