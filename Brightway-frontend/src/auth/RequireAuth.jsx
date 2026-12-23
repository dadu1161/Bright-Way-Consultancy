import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function RequireAuth({ children }) {
  const { isSignedIn, sessionExpired } = useAuth();
  const location = useLocation();
  if (!isSignedIn) {
    const message = sessionExpired ? "Your session expired. Please sign in again." : "Please sign in to continue.";
    return <Navigate to="/login" replace state={{ from: location.pathname, message }} />;
  }
  return children;
}
