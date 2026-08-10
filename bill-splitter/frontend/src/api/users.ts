import type { UserLookUpResult } from "@/types/group";
import api from "./api";

export const lookUpUserByEmail = async (
  email: string,
): Promise<UserLookUpResult> => {
  const { data } = await api.get(`api/user/lookup/${email}`);
  return data;
};
