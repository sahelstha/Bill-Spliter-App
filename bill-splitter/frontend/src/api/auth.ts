import type {
  AuthResponse,
  ChangePasswordRequest,
  LoginRequestType,
  RegisterRequestType,
  User,
} from "../types/auth";
import api from "./api";

export const authUser = async (
  userData: LoginRequestType,
): Promise<AuthResponse> => {
  const { data } = await api.post("api/user/login/", userData);

  return data;
};

export const resgisterUser = async (
  userData: RegisterRequestType,
): Promise<AuthResponse> => {
  const { data } = await api.post("api/user/register/", userData);

  return data;
};

export const fetchProfile = async (): Promise<User> => {
  const { data } = await api.get("api/user/profile/");
  return data;
};

export const updateProfile = async (formData: FormData): Promise<User> => {
  const { data } = await api.patch("api/user/profile/", formData);
  return data;
};

export const changePassword = async (
  passwordData: ChangePasswordRequest,
): Promise<AuthResponse> => {
  const { data } = await api.post("api/user/changepassword/", passwordData);
  return data;
};

export const logoutUser = async (): Promise<void> => {
  await api.post("api/user/logout/");
};

export async function requestPasswordReset(email: string) {
  const res = await api.post("/api/password_reset/", { email });
  return res.data;
}

export async function confirmPasswordReset(payload: {
  token: string;
  password: string;
}) {
  const res = await api.post("/api/password_reset/confirm/", payload);
  return res.data;
}

export async function validateResetToken(token: string) {
  const res = await api.post("/api/password_reset/validate_token/", {
    token,
  });
  return res.data;
}
