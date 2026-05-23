export interface User {
  id: number;
  name: string;
  email: string;
  city: string;
  role?: string;
  username?: string;
}

export interface AuthUser {
  username: string;
  role: string;
  token: string;
}
