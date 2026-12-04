import type { UserDetails } from "@/features/auth/auth.types";
import { createContext, useContext } from "react";

export interface AuthData {
  user: UserDetails | null | undefined;
  login(data: UserDetails): Promise<void>;
  logout(): Promise<void>;
  loading: boolean;
}

export const AuthContext = createContext<AuthData | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
