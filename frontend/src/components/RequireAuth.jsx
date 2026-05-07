import { Navigate } from "react-router";
import { useAuthStore } from "../store/authStore";

const RequireAuth = ({ children }) => {
  const token = useAuthStore((s) => s.token);

  if (!token) return <Navigate to="/login" replace />;
  return children;
};

export default RequireAuth;

