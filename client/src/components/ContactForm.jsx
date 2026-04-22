import { useState } from "react";
import RippleButton from "./RippleButton";
import "./ContactForm.css";

const initialState = {
  name: "",
  email: "",
  message: "",
};

function ContactForm({ onSubmit }) {
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setError("Please complete all fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await onSubmit(formData);
      setFormData(initialState);
    } catch (submitError) {
      setError("Message could not be sent right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card contact-form" onSubmit={handleSubmit}>
      <input
        className="site-input"
        name="name"
        placeholder="Your name"
        value={formData.name}
        onChange={handleChange}
      />
      <input
        className="site-input"
        name="email"
        type="email"
        placeholder="Email address"
        value={formData.email}
        onChange={handleChange}
      />
      <textarea
        className="site-input site-textarea"
        name="message"
        rows="5"
        placeholder="Tell us about your fitness goal"
        value={formData.message}
        onChange={handleChange}
      />
      {error && <p className="form-error">{error}</p>}
      <RippleButton className="primary-button" type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
      </RippleButton>
    </form>
  );
}

export default ContactForm;

