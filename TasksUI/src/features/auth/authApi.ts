import { apiFetch, setCsrfToken } from "@/lib/api-client";
import type {
  AuthResponse,
  UserDetails,
  LoginRequest,
  RegisterRequest,
} from "./auth.types";

async function withCsrfCapture(
  request: Promise<AuthResponse>,
): Promise<UserDetails> {
  const response = await request;
  setCsrfToken(response.csrfToken);
  return response.userResponse;
}

export const authApi = {
  login: (data: LoginRequest) =>
    withCsrfCapture(
      apiFetch<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    ),
  register: (data: RegisterRequest) =>
    withCsrfCapture(
      apiFetch<AuthResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    ),
  refresh: () =>
    withCsrfCapture(
      apiFetch<AuthResponse>("/auth/refresh", {
        method: "POST",
      }),
    ),
  logout: () => apiFetch<void>("/auth/logout", { method: "POST" }),
};
