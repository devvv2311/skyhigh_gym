import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import RippleButton from "./RippleButton";
import "./HeroSection.css";

function HeroSection() {
  const [offset, setOffset] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    let frameId = 0;

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => setOffset(window.scrollY));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="hero-section">
      <div
        className="hero-glow"
        style={{ transform: `translate3d(0, ${offset * 0.15}px, 0)` }}
      />
      <div className="page-container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">SkyHigh Gym & Fitness</p>
          <h1 style={{ transform: `translate3d(0, ${offset * 0.4}px, 0)` }}>
            Train in a calm, premium space built for real progress.
          </h1>
          <p>
            Better coaching, better structure, and better momentum for people who want
            sustainable results without a messy routine.
          </p>
          <div className="hero-actions">
            <RippleButton className="primary-button" onClick={() => navigate("/plans")}>
              Explore Plans
            </RippleButton>
            <RippleButton className="secondary-button" onClick={() => navigate("/ai-advisor")}>
              Try AI Advisor
            </RippleButton>
          </div>
        </div>

        <div className="hero-visual card">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
            alt="SkyHigh gym interior"
          />
          <div className="hero-visual-note">
            Clean equipment zones, premium recovery corners, and strong coaching energy.
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
