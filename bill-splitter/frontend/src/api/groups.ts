import type { Group, GroupMember } from "@/types/group";
import api from "./api";

export const fetchGroups = async (): Promise<Group[]> => {
  const { data } = await api.get("api/groups/");
  return data;
};

export const createGroup = async (groupData: FormData): Promise<Group> => {
  const { data } = await api.post("api/groups/", groupData);
  return data;
};

export const fetchGroup = async (groupId: string): Promise<Group> => {
  const { data } = await api.get(`api/groups/${groupId}`);
  return data;
};

export const fetchGroupMembers = async (
  groupId: string,
): Promise<GroupMember[]> => {
  const { data } = await api.get(`api/groups/${groupId}/members/`);
  return data;
};

export const addGroupMember = async (
  groupId: string,
  userId: number,
): Promise<{ message: string }> => {
  const { data } = await api.post(`api/groups/${groupId}/members/`, {
    user_id: userId,
  });
  return data;
};

export const removeGroupMember = async (
  groupId: string,
  userId: number,
): Promise<{ message: string }> => {
  const { data } = await api.delete(`api/groups/${groupId}/member/${userId}/`);

  return data;
};

export const leaveGroup = async (
  groupId: string,
): Promise<{ message: string }> => {
  const { data } = await api.post(`api/groups/${groupId}/leave/`);
  return data;
};

export const deleteGroup = async (groupId: string): Promise<void> => {
  await api.delete(`api/groups/${groupId}/`);
};

export const updateGroup = async (
  groupId: string,
  data: FormData,
): Promise<Group> => {
  const { data: res } = await api.patch(`api/groups/${groupId}/`, data);
  return res;
};
