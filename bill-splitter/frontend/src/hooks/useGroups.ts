import {
  createGroup,
  deleteGroup,
  fetchGroup,
  fetchGroups,
  leaveGroup,
  updateGroup,
} from "@/api/groups";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addGroupMember,
  fetchGroupMembers,
  removeGroupMember,
} from "@/api/groups";
import { lookUpUserByEmail } from "@/api/users";
import { useNavigate } from "@tanstack/react-router";

export const useGroups = () => {
  return useQuery({
    queryKey: ["groups"],
    queryFn: fetchGroups,
  });
};

export const useCreateGroup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: FormData) => createGroup(data),
    onSuccess: () => {
      // yeta chahi we have to refetch cause hami le data update garey ko le if not do then refresh needed or window.reload
      queryClient.invalidateQueries({ queryKey: ["groups"] });
    },
  });
};

export const useGroup = (groupId: string) => {
  return useQuery({
    queryKey: ["groups", groupId],
    queryFn: () => fetchGroup(groupId),
  });
};

export const useGroupMembers = (groupId: string) => {
  return useQuery({
    queryKey: ["members", groupId],
    queryFn: () => fetchGroupMembers(groupId),
  });
};

export const useAddGroupMember = (groupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: number) => addGroupMember(groupId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["members", groupId] });
    },
  });
};

export const useRemoveGroupMember = (groupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: number) => removeGroupMember(groupId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["members", groupId] });
    },
  });
};

export const useUserLookup = () => {
  return useMutation({
    mutationFn: (email: string) => lookUpUserByEmail(email),
  });
};

export const useLeaveGroup = (groupId: string) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: () => leaveGroup(groupId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["groups"] });
      navigate({ to: "/groups" });
    },
  });
};

export const useDeleteGroup = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (groupId: string) => deleteGroup(groupId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["groups"] });
      navigate({ to: "/groups" });
    },
  });
};

export const useUpdateGroup = (groupId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: FormData) => updateGroup(groupId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["groups"] });
      queryClient.invalidateQueries({ queryKey: ["groups", groupId] });
    },
  });
};
