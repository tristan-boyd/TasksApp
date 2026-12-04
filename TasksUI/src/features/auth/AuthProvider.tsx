import { useMemo, useState } from "react";
import { useNavigate, Outlet } from "react-router";
import { AuthContext } from "./useAuth";
import type { UserDetails } from "@/features/auth/auth.types";
import { useRefreshSession } from "@/features/auth/useQueryAuth";
import { authApi } from "@/features/auth/authApi";
import { useQueryClient } from "@tanstack/react-query";

export const AuthProvider = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const refreshSession = useRefreshSession();
  const [latestUserDetails, setLatestUserDetails] = useState<
    UserDetails | null | undefined
  >(undefined);

  const user =
    latestUserDetails !== undefined
      ? latestUserDetails
      : refreshSession.isSuccess
        ? refreshSession.data
        : refreshSession.isError
          ? null
          : undefined;
  const loading = latestUserDetails === undefined && refreshSession.isLoading;

  const value = useMemo(() => {
    const login = async (data: UserDetails) => {
      setLatestUserDetails(data);
      navigate("/projects");
    };

    const logout = async () => {
      try {
        await authApi.logout();
      } catch (error) {
        // Still clear local state if the server call fails (e.g. session already expired)
        console.error("Logout request failed", error);
      } finally {
        queryClient.clear();
        setLatestUserDetails(null);
        navigate("/", { replace: true });
      }
    };

    return { user, login, logout, loading };
  }, [user, navigate, loading, queryClient]);
  return (
    <AuthContext.Provider value={value}>
      <Outlet />
    </AuthContext.Provider>
  );
};
