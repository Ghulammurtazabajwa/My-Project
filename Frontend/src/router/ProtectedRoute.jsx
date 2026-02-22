import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const {accessTokenMemory, user } = useAuth();

  if (!accessTokenMemory || !user) return <Navigate to="/login" replace />;

  return children;
}
