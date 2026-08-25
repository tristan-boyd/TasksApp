import { useMutation } from "@tanstack/react-query";
import { loginApi } from "./authApi";
import type { LoginRequest, RegisterRequest } from "./auth.types";
import { useAuth } from "@/hooks/useAuth";

export function useLogin() {
  const auth = useAuth();
  return useMutation({
    mutationFn: (loginRequest: LoginRequest) => loginApi.login(loginRequest),
    onSuccess: (user) => {
      auth?.login(user);
    },
  });
}

export function useRegister() {
  const auth = useAuth();
  return useMutation({
    mutationFn: (registerRequest: RegisterRequest) =>
      loginApi.register(registerRequest),
    onSuccess: (user) => {
      auth?.login(user);
    },
  });
}
