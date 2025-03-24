import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

const ProtectedRoutes = () => {
  const { user, isAuthenticated } = useAuth();
  console.log('.... protected routes........',!!user);
  return isAuthenticated ? <Outlet /> : <Navigate to="/login2" />;
};

export default ProtectedRoutes;
