import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import { useNavigate, Outlet } from "react-router";

export const ProtectedRoute = () => {
  const navigate = useNavigate();
  const data = useAuth();

  useEffect(() => {
    if (!data?.user) {
      navigate("/login");
      return;
    }
  });

  return <Outlet />;
};
