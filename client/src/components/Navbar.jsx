import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

const links = [
  { label: "Home", to: "/" },
  { label: "Plans", to: "/plans" },
  { label: "Trainers", to: "/trainers" },
  { label: "AI Advisor", to: "/ai-advisor" },
  { label: "Customize", to: "/customize" },
  { label: "Contact", to: "/contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const updateScrollState = () => {
      const currentScroll = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percentage = documentHeight > 0 ? (currentScroll / documentHeight) * 100 : 0;

      setScrolled(currentScroll > 16);
      setProgress(percentage);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navItems = useMemo(() => {
    const dynamicLinks = [...links];

    if (user?.role === "user") {
      dynamicLinks.splice(5, 0, { label: "My Plans", to: "/dashboard" });
    }

    if (user?.role === "admin") {
      dynamicLinks.push({ label: "Admin", to: "/admin" });
    }

    return dynamicLinks.map((link) => (
        <NavLink
          key={link.label}
          to={link.to}
          className={({ isActive }) =>
            `nav-link ${isActive ? "nav-link-active" : ""}`
          }
        >
          {link.label}
        </NavLink>
      ));
  }, [user]);

  const authActions = (
    <div className="nav-auth">
      {user ? (
        <>
          <span className="nav-user-pill">{user.name}</span>
          <button type="button" className="secondary-button nav-auth-button" onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" className="secondary-button nav-auth-button">
            Sign In
          </Link>
          <Link to="/signup" className="primary-button nav-auth-button">
            Sign Up
          </Link>
          <Link to="/admin/login" className="secondary-button nav-auth-button">
            Admin Login
          </Link>
        </>
      )}
    </div>
  );

  return (
    <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
      <div className="site-progress" style={{ width: `${progress}%` }} />
      <nav className="site-nav page-container">
        <Link to="/" className="brand-mark">
          SkyHigh <span>Gym</span>
        </Link>

        <div className="site-nav-links">
          {navItems}
          {authActions}
        </div>

        <button
          className="nav-toggle"
          type="button"
          onClick={() => setMenuOpen((currentValue) => !currentValue)}
        >
          Menu
        </button>
      </nav>

      <div className={`mobile-drawer ${menuOpen ? "mobile-drawer-open" : ""}`}>
        {navItems}
        {authActions}
      </div>
    </header>
  );
}

export default Navbar;
