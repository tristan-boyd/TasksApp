import { useAuth } from "@/features/auth/useAuth";
import { useEffect } from "react";
import { useNavigate, Outlet } from "react-router";

export const ProtectedRoute = () => {
  const navigate = useNavigate();
  const data = useAuth();

  useEffect(() => {
    if (data?.loading) return;
    if (!data?.user) {
      navigate("/login");
      return;
    }
  }, [data?.loading, data?.user, navigate]);

  if (data?.loading) return null;

  return <Outlet />;
};
