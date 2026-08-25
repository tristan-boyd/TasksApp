import { useQuery } from "@tanstack/react-query";
import { authApi } from "./authApi";

export function useRefreshSession() {
  return useQuery({
    queryKey: ["auth", "session"],
    queryFn: () => authApi.refresh(),
    retry: false,
  });
}
