import useReveal from "../hooks/useReveal";
import { resolveAssetUrl } from "../utils/api";
import "./TrainerCard.css";

function TrainerCard({ trainer, index = 0 }) {
  const { ref, isVisible } = useReveal({ delay: index * 80 });

  return (
    <article ref={ref} className={`card trainer-card reveal-up ${isVisible ? "reveal-visible" : ""}`}>
      <div className="trainer-image-wrap">
        <img
          src={resolveAssetUrl(trainer.image)}
          alt={trainer.name}
          className="trainer-image"
        />
      </div>
      <div className="trainer-content">
        <p className="trainer-eyebrow">{trainer.expertise}</p>
        <h3>{trainer.name}</h3>
        <p className="trainer-copy">
          Practical coaching, cleaner movement, and routines matched to real-life schedules.
        </p>
      </div>
    </article>
  );
}

export default TrainerCard;
