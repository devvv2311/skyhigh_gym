import useReveal from "../hooks/useReveal";
import SectionIntro from "./SectionIntro";
import "./WhyUsSection.css";

function WhyCard({ item, index }) {
  const { ref, isVisible } = useReveal({ delay: index * 80 });

  return (
    <article ref={ref} className={`card why-card reveal-up ${isVisible ? "reveal-visible" : ""}`}>
      <p className="why-icon">{item.icon}</p>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  );
}

function WhyUsSection({ items }) {
  return (
    <section className="page-section page-container">
      <SectionIntro
        eyebrow="Why SkyHigh"
        title="Designed to make premium training feel clear, personal, and sustainable."
        description="A clean structure, trusted coaching, and the kind of gym environment that keeps people returning every week."
      />

      <div className="why-grid">
        {items.map((item, index) => (
          <WhyCard key={item.title} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}

export default WhyUsSection;

