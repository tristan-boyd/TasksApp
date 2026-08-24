import { createContext, useContext } from "react";

export interface AuthData {
  login(data: string): Promise<void>;
  logout(): void;
}

export const AuthContext = createContext<AuthData | null>(null);

export const useAuth = () => {
  return useContext(AuthContext);
};
