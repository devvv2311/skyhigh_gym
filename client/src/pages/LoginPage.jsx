import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SectionIntro from "../components/SectionIntro";
import RippleButton from "../components/RippleButton";
import { useAuth } from "../context/AuthContext";
import "./AuthPage.css";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, user } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (user) {
      navigate(user.role === "admin" ? "/admin" : "/dashboard", { replace: true });
    }
  }, [navigate, user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await login(form);
      const nextPath =
        location.state?.from?.pathname ||
        (response.user.role === "admin" ? "/admin" : "/dashboard");

      navigate(nextPath, { replace: true });
    } catch (error) {
      setStatus(error.message || "Could not sign you in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section page-container auth-page">
      <SectionIntro
        eyebrow="Member Sign In"
        title="Access your account, custom plans, and member-only tools."
        description="Use your member account to keep your requests private and tied to your own profile."
      />

      <form className="card auth-card" onSubmit={handleSubmit}>
        <h3>Welcome Back</h3>
        <input
          className="site-input"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
        />
        <input
          className="site-input"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
        />
        {status && <p className="auth-status">{status}</p>}
        <div className="auth-actions">
          <RippleButton className="primary-button" type="submit" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </RippleButton>
          <Link to="/signup" className="secondary-button">
            Create Account
          </Link>
        </div>
        <p className="auth-helper">
          Admin access is separate. <Link to="/admin/login">Go to admin login</Link>.
        </p>
      </form>
    </section>
  );
}

export default LoginPage;
