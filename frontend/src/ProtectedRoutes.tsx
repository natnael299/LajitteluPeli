import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./utils/auth";

type ProtectedRoutesProp = {
  role: "user" | "admin";
};

function ProtectedRoutes({ role }: ProtectedRoutesProp) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace={true} />;
  }

  if (user?.role !== role) {
    if (role == "admin") {
      return <Navigate to="/dashboard" />;
    } else {
      return <Navigate to="/" />;
    }
  }

  return <Outlet />;
}

export default ProtectedRoutes;
