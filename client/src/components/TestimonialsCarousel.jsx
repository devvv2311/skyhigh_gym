import SectionIntro from "./SectionIntro";
import "./TestimonialsCarousel.css";

function TestimonialsCarousel({ items }) {
  return (
    <section className="page-section page-container">
      <SectionIntro
        eyebrow="Testimonials"
        title="Members who stayed for the results and the atmosphere."
        description="Simple feedback cards with a clean rotating layout to keep the home page feeling alive."
      />

      <div className="testimonials-track">
        <div className="testimonials-strip">
          {[...items, ...items].map((item, index) => (
            <article key={`${item.name}-${index}`} className="card testimonial-card">
              <p className="testimonial-stars">★★★★★</p>
              <h3>{item.name}</h3>
              <p>{item.quote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsCarousel;

