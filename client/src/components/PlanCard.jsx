import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import useReveal from "../hooks/useReveal";
import RippleButton from "./RippleButton";
import { formatPrice } from "../utils/format";
import "./PlanCard.css";

function PlanCard({ plan, index = 0, featured = false }) {
  const { ref, isVisible } = useReveal({ delay: index * 80 });
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleJoin = () => {
    if (user?.role === "user") {
      navigate("/customize", { state: { selectedPlanName: plan.name } });
      return;
    }

    navigate("/login", { state: { selectedPlanName: plan.name } });
  };

  return (
    <article
      ref={ref}
      className={`card plan-card reveal-up ${isVisible ? "reveal-visible" : ""} ${
        featured || plan.popular ? "plan-card-featured" : ""
      }`}
    >
      <div className="plan-card-header">
        <div>
          <p className="plan-card-label">Membership</p>
          <h3>{plan.name}</h3>
        </div>
        {(featured || plan.popular) && <span className="plan-badge">Most Popular</span>}
      </div>

      <p className="plan-price">{formatPrice(plan.price)}<span>/ month</span></p>

      <ul className="plan-features">
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <RippleButton className="primary-button plan-button" onClick={handleJoin}>
        Join This Plan
      </RippleButton>
    </article>
  );
}

export default PlanCard;
