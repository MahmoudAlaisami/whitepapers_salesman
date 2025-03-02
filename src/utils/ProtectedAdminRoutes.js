import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

const ProtectedAdminRoutes = () => {
  const { adminState } = useAuth();
  return adminState ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedAdminRoutes;
