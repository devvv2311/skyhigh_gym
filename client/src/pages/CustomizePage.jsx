import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import SectionIntro from "../components/SectionIntro";
import RippleButton from "../components/RippleButton";
import { useAuth } from "../context/AuthContext";
import { api } from "../utils/api";
import { customAddons, durations, fallbackPlans } from "../data/siteData";
import { formatPrice } from "../utils/format";
import "./CustomizePage.css";

function CustomizePage() {
  const location = useLocation();
  const { user } = useAuth();
  const [plans, setPlans] = useState(fallbackPlans);
  const [selectedPlan, setSelectedPlan] = useState(fallbackPlans[0]);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [duration, setDuration] = useState(durations[0]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const loadPlans = async () => {
      try {
        const data = await api.get("/plans");

        if (data.length) {
          setPlans(data);
          const requestedPlan = location.state?.selectedPlanName;
          const matchedPlan =
            data.find((plan) => plan.name.toLowerCase() === requestedPlan?.toLowerCase()) || data[0];
          setSelectedPlan(matchedPlan);
        }
      } catch (error) {
        console.error("Could not load plans.", error);
      }
    };

    loadPlans();
  }, [location.state]);

  const totalPrice = useMemo(() => {
    const addonsTotal = selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
    const monthlyTotal = selectedPlan.price + addonsTotal;
    const discountFactor = duration.discount ? 1 - duration.discount : 1;

    return Math.round(monthlyTotal * duration.multiplier * discountFactor);
  }, [duration, selectedAddons, selectedPlan]);

  const toggleAddon = (addon) => {
    setSelectedAddons((currentAddons) => {
      const exists = currentAddons.some((item) => item.name === addon.name);

      if (exists) {
        return currentAddons.filter((item) => item.name !== addon.name);
      }

      return [...currentAddons, addon];
    });
  };

  const submitCustomPlan = async () => {
    try {
      await api.post("/custom-plans", {
        baseplan: selectedPlan.name,
        addons: selectedAddons.map((item) => item.name),
        duration: duration.value,
        totalPrice,
      });
      setStatus("Custom plan request sent successfully.");
    } catch (error) {
      setStatus("Could not send your custom plan request.");
    }
  };

  return (
    <section className="page-section page-container customize-page">
      <SectionIntro
        eyebrow="Customize Your Plan"
        title="Build a membership that matches your routine, budget, and recovery needs."
        description="This member-only page saves each custom request to your own account so other users cannot view it."
      />

      <div className="customize-layout">
        <div className="customize-main">
          <div className="card customize-step">
            <p className="customize-step-number">Step 1</p>
            <h3>Choose a base plan</h3>
            <div className="choice-grid">
              {plans.map((plan) => (
                <button
                  key={plan._id || plan.name}
                  type="button"
                  className={`choice-card ${
                    selectedPlan.name === plan.name ? "choice-card-active" : ""
                  }`}
                  onClick={() => setSelectedPlan(plan)}
                >
                  <strong>{plan.name}</strong>
                  <span>{formatPrice(plan.price)}/month</span>
                </button>
              ))}
            </div>
          </div>

          <div className="card customize-step">
            <p className="customize-step-number">Step 2</p>
            <h3>Add optional extras</h3>
            <div className="chips-wrap">
              {customAddons.map((addon) => {
                const active = selectedAddons.some((item) => item.name === addon.name);

                return (
                  <button
                    key={addon.name}
                    type="button"
                    className={`addon-chip ${active ? "addon-chip-active" : ""}`}
                    onClick={() => toggleAddon(addon)}
                  >
                    {addon.name} <span>{formatPrice(addon.price)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="card customize-step">
            <p className="customize-step-number">Step 3</p>
            <h3>Select duration</h3>
            <div className="choice-grid">
              {durations.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`choice-card ${duration.value === item.value ? "choice-card-active" : ""}`}
                  onClick={() => setDuration(item)}
                >
                  <strong>{item.value}</strong>
                  <span>{item.savings}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="card summary-card">
          <p className="section-eyebrow">Live Summary</p>
          <h3>{selectedPlan.name} Custom Plan</h3>
          <div className="summary-row">
            <span>Base plan</span>
            <strong>{formatPrice(selectedPlan.price)}</strong>
          </div>
          <div className="summary-stack">
            {selectedAddons.length ? (
              selectedAddons.map((addon) => (
                <div key={addon.name} className="summary-row">
                  <span>{addon.name}</span>
                  <strong>{formatPrice(addon.price)}</strong>
                </div>
              ))
            ) : (
              <p className="summary-muted">No add-ons selected yet.</p>
            )}
          </div>
          <div className="summary-row">
            <span>Duration</span>
            <strong>{duration.value}</strong>
          </div>
          <div className="summary-row">
            <span>Discount</span>
            <strong>{duration.savings}</strong>
          </div>

          <div className="site-input summary-readonly">{user?.email}</div>

          <div className="summary-total">
            <span>Total Price</span>
            <strong>{formatPrice(totalPrice)}</strong>
          </div>

          {status && <p className="summary-status">{status}</p>}

          <RippleButton className="primary-button" onClick={submitCustomPlan}>
            Request This Plan
          </RippleButton>
        </aside>
      </div>
    </section>
  );
}

export default CustomizePage;
