import { apiFetch } from "@/lib/api-client";
import type { LoginRequest, RegisterRequest } from "./auth.types";

export const loginApi = {
  login: (data: LoginRequest) =>
    apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  register: (data: RegisterRequest) =>
    apiFetch("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
