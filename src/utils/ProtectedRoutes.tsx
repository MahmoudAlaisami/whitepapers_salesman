import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export const ProtectedRoutes = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace/>;
};

export const ProtectedAdminRoutes = () => {
  const { adminState } = useAuth();
  return adminState ? <Outlet /> : <Navigate to="/login" replace/>;
};

export const Authredirect = () => {
  const {isAuthenticated, adminState, user} = useAuth();
  console.log('.... ',{user, auth: isAuthenticated()});
  return isAuthenticated() ? <Navigate to={adminState ? "/admin" : "/home"} replace/> : <Outlet /*Navigate to="/login"*/ />
}

// export default ProtectedRoutes;
