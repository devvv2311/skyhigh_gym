import { useEffect, useState } from "react";
import SectionIntro from "../components/SectionIntro";
import PlanCard from "../components/PlanCard";
import { api } from "../utils/api";
import { fallbackPlans } from "../data/siteData";
import "./PlansPage.css";

function PlansPage() {
  const [plans, setPlans] = useState(fallbackPlans);

  useEffect(() => {
    const loadPlans = async () => {
      try {
        const data = await api.get("/plans");

        if (data.length) {
          setPlans(data);
        }
      } catch (error) {
        console.error("Could not fetch plans.", error);
      }
    };

    loadPlans();
  }, []);

  return (
    <section className="page-section page-container plans-page">
      <SectionIntro
        eyebrow="Membership Plans"
        title="Premium plans with clean pricing and clear value."
        description="The layout keeps comparison simple, while the featured plan holds focus as the user scrolls."
      />

      <div className="plans-page-grid">
        {plans.map((plan, index) => (
          <PlanCard
            key={plan._id || plan.name}
            plan={plan}
            index={index}
            featured={index === 1 || plan.popular}
          />
        ))}
      </div>
    </section>
  );
}

export default PlansPage;

