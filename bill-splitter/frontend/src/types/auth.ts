export interface RegisterRequestType {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  password2: string;
}

export interface LoginRequestType {
  email: string;
  password: string;
}

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  profile_picture?: string;
}

export interface ProfileResponse {
  user: User;
}

export interface ChangePasswordRequest {
  current_password: string;
  password: string;
  password2: string;
}

export interface AuthResponse {
  message: string;
}
