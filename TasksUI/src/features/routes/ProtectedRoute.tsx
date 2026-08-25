import { useAuth } from "@/hooks/useAuth";
import { useNavigate, Outlet } from "react-router";

export const ProtectedRoute = () => {
  const navigate = useNavigate();
  const data = useAuth();

  // Todo: add check for is logged in and route to login if not.

  return <Outlet />;
};
