import { useMutation } from "@tanstack/react-query";
import { authApi } from "./authApi";
import type { LoginRequest, RegisterRequest } from "./auth.types";
import { useAuth } from "@/features/auth/useAuth";

export function useLogin() {
  const auth = useAuth();
  return useMutation({
    mutationFn: (loginRequest: LoginRequest) => authApi.login(loginRequest),
    onSuccess: (user) => {
      auth?.login(user);
    },
  });
}

export function useRegister() {
  const auth = useAuth();
  return useMutation({
    mutationFn: (registerRequest: RegisterRequest) =>
      authApi.register(registerRequest),
    onSuccess: (user) => {
      auth?.login(user);
    },
  });
}
