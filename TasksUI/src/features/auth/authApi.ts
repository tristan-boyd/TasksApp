import { apiFetch } from "@/lib/api-client";
import type { LoginRequest, RegisterRequest, UserDetails } from "./auth.types";

export const authApi = {
  login: (data: LoginRequest) =>
    apiFetch<UserDetails>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  register: (data: RegisterRequest) =>
    apiFetch<UserDetails>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  refresh: () =>
    apiFetch<UserDetails>("/auth/refresh", {
      method: "POST",
    }),
};
