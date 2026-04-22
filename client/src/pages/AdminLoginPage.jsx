import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SectionIntro from "../components/SectionIntro";
import RippleButton from "../components/RippleButton";
import { useAuth } from "../context/AuthContext";
import "./AuthPage.css";

function AdminLoginPage() {
  const navigate = useNavigate();
  const { adminLogin, user } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (user?.role === "admin") {
      navigate("/admin", { replace: true });
    }
  }, [navigate, user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await adminLogin(form);
      navigate("/admin", { replace: true });
    } catch (error) {
      setStatus(error.message || "Could not sign in as admin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section page-container auth-page">
      <SectionIntro
        eyebrow="Admin Access"
        title="Use a separate admin session to manage sensitive gym records."
        description="This login is isolated from the normal member flow so regular users cannot browse admin data."
      />

      <form className="card auth-card" onSubmit={handleSubmit}>
        <h3>Admin Sign In</h3>
        <input
          className="site-input"
          type="email"
          placeholder="Admin email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
        />
        <input
          className="site-input"
          type="password"
          placeholder="Admin password"
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
        />
        {status && <p className="auth-status">{status}</p>}
        <div className="auth-actions">
          <RippleButton className="primary-button" type="submit" disabled={loading}>
            {loading ? "Signing In..." : "Enter Admin Panel"}
          </RippleButton>
          <Link to="/login" className="secondary-button">
            Member Login
          </Link>
        </div>
      </form>
    </section>
  );
}

export default AdminLoginPage;
