export interface User {
  id?: number;
  username: string;
  email?: string;
  fullName?: string;
  role?: string;
  token?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
    user: User;
  };
}