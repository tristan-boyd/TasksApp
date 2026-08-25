import { useMemo, useState } from "react";
import { useNavigate, Outlet } from "react-router";
import { AuthContext } from "../hooks/useAuth";
import type { UserDetails } from "@/features/auth/auth.types";
import { useRefreshSession } from "@/features/auth/useQueryAuth";

export const AuthProvider = () => {
  const navigate = useNavigate();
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

    const logout = () => {
      setLatestUserDetails(null);
      navigate("/home", { replace: true });
    };

    return { user, login, logout, loading };
  }, [user, navigate, loading]);
  return (
    <AuthContext.Provider value={value}>
      <Outlet />
    </AuthContext.Provider>
  );
};
