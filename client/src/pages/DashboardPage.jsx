import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SectionIntro from "../components/SectionIntro";
import RippleButton from "../components/RippleButton";
import { useAuth } from "../context/AuthContext";
import { api } from "../utils/api";
import { formatDate, formatPrice } from "../utils/format";
import "./AuthPage.css";
import "./DashboardPage.css";

function DashboardPage() {
  const { user } = useAuth();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  const loadMyPlans = async () => {
    setLoading(true);

    try {
      const data = await api.get("/custom-plans/mine");
      setPlans(data);
    } catch (error) {
      setStatus(error.message || "Could not load your saved plans.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyPlans();
  }, []);

  return (
    <section className="page-section page-container">
      <SectionIntro
        eyebrow="My Dashboard"
        title="Review only the custom plan requests connected to your own account."
        description="This page is private to the signed-in member, so you cannot view anyone else's requests."
      />

      <div className="dashboard-layout">
        <div className="card dashboard-welcome">
          <h3>{user?.name}</h3>
          <p>{user?.email}</p>
          <p>Use this dashboard to track the custom plans you have submitted so far.</p>
        </div>

        <div className="dashboard-list-header">
          <div>
            <h3>My Custom Plans</h3>
            <p>Only your own requests are loaded from MongoDB.</p>
          </div>
          <div className="auth-actions">
            <RippleButton className="secondary-button" onClick={loadMyPlans} disabled={loading}>
              {loading ? "Refreshing..." : "Refresh"}
            </RippleButton>
            <Link to="/customize" className="primary-button">
              Create New Plan
            </Link>
          </div>
        </div>

        {status && (
          <div className="card">
            <p>{status}</p>
          </div>
        )}

        <div className="dashboard-grid">
          {plans.length ? (
            plans.map((plan) => (
              <article key={plan._id} className="card dashboard-card">
                <div className="dashboard-card-head">
                  <div>
                    <h3>{plan.baseplan}</h3>
                    <p>{plan.email}</p>
                  </div>
                  <span>{formatDate(plan.createdAt)}</span>
                </div>
                <p>Duration: {plan.duration}</p>
                <p>Total: {formatPrice(plan.totalPrice)}</p>
                <ul className="dashboard-tag-list">
                  {plan.addons?.length ? (
                    plan.addons.map((addon) => <li key={`${plan._id}-${addon}`}>{addon}</li>)
                  ) : (
                    <li>No add-ons selected</li>
                  )}
                </ul>
              </article>
            ))
          ) : (
            <div className="card">
              <p>No custom plans submitted yet.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default DashboardPage;
