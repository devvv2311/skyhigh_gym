import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, roles }) {
  const { loading, user } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <section className="page-section page-container">
        <div className="card">
          <p>Checking your session...</p>
        </div>
      </section>
    );
  }

  if (!user) {
    const loginTarget = roles?.includes("admin") ? "/admin/login" : "/login";
    return <Navigate to={loginTarget} replace state={{ from: location }} />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />;
  }

  return children;
}

export default ProtectedRoute;
