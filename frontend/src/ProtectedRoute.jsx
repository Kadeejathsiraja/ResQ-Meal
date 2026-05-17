import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const userRaw = localStorage.getItem("user");
  const user = userRaw ? JSON.parse(userRaw) : null;

  if (!token || !user) {
    if (allowedRoles?.includes("admin")) return <Navigate to="/admin-login" replace />;
    if (allowedRoles?.includes("hotel")) return <Navigate to="/hotel-login" replace />;
    if (allowedRoles?.includes("user")) return <Navigate to="/user-login" replace />;
    return <Navigate to="/roles" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/roles" replace />;
  }

  return children;
}
