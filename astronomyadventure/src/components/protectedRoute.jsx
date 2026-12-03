
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../firebase/AuthContext";

function ProtectedRoute() {
  const { currentUser, loading } = useAuth();

  // Wait for Firebase to check the user's login status
  if (loading) {
    return <p className="loading-message">Checking your account...</p>;
  }

  // If the user is not logged in, redirect to Login
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // If logged in, allow access to the requested page
  return <Outlet />;
}

export default ProtectedRoute;
