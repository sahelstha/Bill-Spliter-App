import {
  authUser,
  changePassword,
  fetchProfile,
  logoutUser,
  requestPasswordReset,
  resgisterUser,
  updateProfile,
} from "@/api/auth";
import type { LoginRequestType, RegisterRequestType } from "@/types/auth";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useAuth = () => {
  return useMutation({
    mutationFn: (userData: LoginRequestType) => authUser(userData),
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (userRegistrationData: RegisterRequestType) =>
      resgisterUser(userRegistrationData),
  });
};

export const useProfile = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: fetchProfile,
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: changePassword,
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.clear();
    },
  });
};

export const useRequestPasswordReset = () => {
  return useMutation({
    mutationFn: requestPasswordReset,
  });
};
