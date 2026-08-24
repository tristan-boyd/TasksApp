import { useMutation } from "@tanstack/react-query";
import { loginApi } from "./authApi";
import type { LoginRequest, RegisterRequest } from "./auth.types";

export function useLogin() {
  return useMutation({
    mutationFn: (loginRequest: LoginRequest) => loginApi.login(loginRequest),
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: (registerRequest: RegisterRequest) =>
      loginApi.register(registerRequest),
  });
}
