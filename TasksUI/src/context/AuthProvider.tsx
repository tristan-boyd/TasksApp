import { useEffect, useMemo, useRef } from "react";
import { useNavigate, Outlet } from "react-router";
import { useState } from "react";
import { AuthContext } from "../hooks/useAuth";
import type { UserDetails } from "@/features/auth/auth.types";
import { useRefresh } from "@/features/auth/useMutateAuth";

export const AuthProvider = () => {
  const refresh = useRefresh();
  const navigate = useNavigate();
  const [user, setUser] = useState<UserDetails | null | undefined>();
  const [loading, setLoading] = useState(true);
  const didRefresh = useRef(false);

  useEffect(() => {
    if (didRefresh.current) return;
    didRefresh.current = true;

    refresh.mutate(undefined, {
      onSuccess: (data) => setUser(data),
      onError: () => setUser(null),
      onSettled: () => setLoading(false),
    });
  }, []);

  const value = useMemo(() => {
    const login = async (data: UserDetails) => {
      setUser(data);
      navigate("/projects");
    };

    const logout = () => {
      setUser(null);
      navigate("/home", { replace: true });
    };

    return { user, login, logout, loading };
  }, [user, navigate, setUser, loading]);
  return (
    <AuthContext.Provider value={value}>
      <Outlet />
    </AuthContext.Provider>
  );
};
