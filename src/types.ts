export type UserRole = 'admin' | 'owner';

export interface User {
  username: string;
  role: UserRole;
  token: string;
}

export interface Card {
  id: number;
  title: string;
  description: string;
  status: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

