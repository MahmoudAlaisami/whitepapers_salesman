import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

const ProtectedAdminRoutes = () => {
  const { adminState } = useAuth();
  console.log('.... adminState',adminState);
  return adminState ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedAdminRoutes;
