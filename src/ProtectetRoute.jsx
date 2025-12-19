import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // Frontend-only auth: check `localStorage.user` presence
  const raw = localStorage.getItem("user");
  const user = raw ? JSON.parse(raw) : null;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
