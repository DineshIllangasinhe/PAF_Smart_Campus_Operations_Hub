export type UserRole = "USER" | "ADMIN" | "TECHNICIAN";

export interface AppUser {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}
