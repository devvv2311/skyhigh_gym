import useReveal from "../hooks/useReveal";
import "./SectionIntro.css";

function SectionIntro({ eyebrow, title, description, centered = false }) {
  const { ref, isVisible } = useReveal();

  return (
    <div
      ref={ref}
      className={`section-intro reveal-up ${isVisible ? "reveal-visible" : ""} ${
        centered ? "section-intro-centered" : ""
      }`}
    >
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      <p className="section-description">{description}</p>
    </div>
  );
}

export default SectionIntro;

