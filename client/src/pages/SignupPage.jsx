import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SectionIntro from "../components/SectionIntro";
import RippleButton from "../components/RippleButton";
import { useAuth } from "../context/AuthContext";
import "./AuthPage.css";

function SignupPage() {
  const navigate = useNavigate();
  const { signup, user } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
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
      await signup(form);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setStatus(error.message || "Could not create your account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section page-container auth-page">
      <SectionIntro
        eyebrow="Create Account"
        title="Set up a personal member account with protected access to your plans."
        description="Your sign-up creates a normal user account only. Admin privileges are not exposed here."
      />

      <form className="card auth-card" onSubmit={handleSubmit}>
        <h3>Join as a Member</h3>
        <input
          className="site-input"
          placeholder="Full name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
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
          placeholder="Password (min 8 characters)"
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
        />
        {status && <p className="auth-status">{status}</p>}
        <div className="auth-actions">
          <RippleButton className="primary-button" type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Account"}
          </RippleButton>
          <Link to="/login" className="secondary-button">
            Already Have an Account
          </Link>
        </div>
      </form>
    </section>
  );
}

export default SignupPage;
