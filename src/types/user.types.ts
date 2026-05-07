type Role = "admin" | "user" | "manager";
export interface User {
  id: number;
  name: string;
  email: string;
  role?: Role;
}