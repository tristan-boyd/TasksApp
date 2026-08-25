import { useMemo } from "react";
import { useNavigate, Outlet } from "react-router";
import { useState } from "react";
import { AuthContext } from "../hooks/useAuth";
import type { UserDetails } from "@/features/auth/auth.types";

export const AuthProvider = () => {
  const [user, setUser] = useState<UserDetails | null | undefined>();
  const navigate = useNavigate();

  const value = useMemo(() => {
    const login = async (data: UserDetails) => {
      setUser(data);
      navigate("/projects");
    };

    const logout = () => {
      setUser(null);
      navigate("/home", { replace: true });
    };

    return { user, login, logout };
  }, [user, navigate, setUser]);
  return (
    <AuthContext.Provider value={value}>
      <Outlet />
    </AuthContext.Provider>
  );
};
