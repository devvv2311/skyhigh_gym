import { useState } from "react";
import SectionIntro from "../components/SectionIntro";
import ContactForm from "../components/ContactForm";
import useReveal from "../hooks/useReveal";
import { api } from "../utils/api";
import "./ContactPage.css";

function ContactPage() {
  const [status, setStatus] = useState("");
  const { ref, isVisible } = useReveal({ delay: 80 });

  const handleSubmit = async (formData) => {
    await api.post("/contact", formData);
    setStatus("Message sent successfully. We will reach out soon.");
  };

  return (
    <section className="page-section page-container contact-page">
      <SectionIntro
        eyebrow="Contact"
        title="Ask about memberships, schedules, trainers, or your first visit."
        description="The contact page keeps the interface simple, smooth, and easy to explain in a demo."
      />

      <div className="contact-page-grid">
        <div ref={ref} className={`card contact-info reveal-up ${isVisible ? "reveal-visible" : ""}`}>
          <p className="section-eyebrow">Reach Out</p>
          <h3>Start your routine with guidance, not confusion.</h3>
          <p>
            SkyHigh answers questions about plans, trainer help, availability, and custom
            packages for different goals.
          </p>
          <ul>
            <li>Location: 21 Skyline Avenue, Downtown</li>
            <li>Email: hello@skyhighgym.com</li>
            <li>Phone: +91 98765 43210</li>
          </ul>
          {status && <div className="contact-success">{status}</div>}
        </div>

        <ContactForm onSubmit={handleSubmit} />
      </div>
    </section>
  );
}

export default ContactPage;

