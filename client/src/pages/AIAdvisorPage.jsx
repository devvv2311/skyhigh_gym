import { useMemo, useState } from "react";
import SectionIntro from "../components/SectionIntro";
import RippleButton from "../components/RippleButton";
import {
  calculateBmi,
  getBmiCategory,
  getDietPlan,
  getPlanRecommendation,
} from "../utils/ai";
import { fallbackPlans } from "../data/siteData";
import "./AIAdvisorPage.css";

const bmiInitial = {
  age: "",
  weight: "",
  height: "",
  gender: "Male",
  goal: "Weight Loss",
  dietPreference: "Pure Veg",
};

const planInitial = {
  goal: "Weight Loss",
  level: "Beginner",
  days: 3,
  budget: 3000,
  injuries: "",
};

function AIAdvisorPage() {
  const [activeTab, setActiveTab] = useState("bmi");
  const [bmiForm, setBmiForm] = useState(bmiInitial);
  const [planForm, setPlanForm] = useState(planInitial);
  const [dietResult, setDietResult] = useState(null);
  const [planResult, setPlanResult] = useState(null);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  const bmiValue = useMemo(
    () => calculateBmi(bmiForm.weight, bmiForm.height),
    [bmiForm.height, bmiForm.weight]
  );
  const bmiCategory = getBmiCategory(bmiValue);

  const requestDietPlan = async (event) => {
    event.preventDefault();
    setLoading("diet");
    setError("");

    try {
      const response = await getDietPlan({
        age: bmiForm.age,
        weight: bmiForm.weight,
        height: bmiForm.height,
        gender: bmiForm.gender,
        goal: bmiForm.goal,
        bmi: bmiValue,
        dietPreference: bmiForm.dietPreference,
      });
      setDietResult(response);
    } catch (requestError) {
      setError(requestError.message || "Could not generate the AI diet plan right now.");
    } finally {
      setLoading("");
    }
  };

  const requestPlanAdvice = async (event) => {
    event.preventDefault();
    setLoading("plan");
    setError("");

    try {
      const availablePlans = fallbackPlans.map((plan) => ({
        name: plan.name,
        price: plan.price,
        features: plan.features,
      }));

      const response = await getPlanRecommendation({
        goal: planForm.goal,
        level: planForm.level,
        days: planForm.days,
        budget: planForm.budget,
        injuries: planForm.injuries,
        plans: availablePlans,
      });
      setPlanResult(response);
    } catch (requestError) {
      setError(requestError.message || "Could not generate the plan recommendation right now.");
    } finally {
      setLoading("");
    }
  };

  return (
    <section className="page-section page-container ai-page">
      <SectionIntro
        eyebrow="AI Advisor"
        title="Use smart guidance for diet planning, BMI insight, and choosing the right membership."
        description="Both tabs call the backend AI routes and render structured results in clean cards."
      />

      <div className="ai-tabs">
        <button
          type="button"
          className={`admin-tab ${activeTab === "bmi" ? "admin-tab-active" : ""}`}
          onClick={() => setActiveTab("bmi")}
        >
          BMI + Diet Plan
        </button>
        <button
          type="button"
          className={`admin-tab ${activeTab === "plan" ? "admin-tab-active" : ""}`}
          onClick={() => setActiveTab("plan")}
        >
          Choose My Plan
        </button>
      </div>

      {error && <div className="card ai-error">{error}</div>}

      {activeTab === "bmi" && (
        <div className="ai-layout">
          <form className="card ai-form" onSubmit={requestDietPlan}>
            <input
              className="site-input"
              type="number"
              placeholder="Age"
              value={bmiForm.age}
              onChange={(event) => setBmiForm({ ...bmiForm, age: event.target.value })}
            />
            <input
              className="site-input"
              type="number"
              placeholder="Weight (kg)"
              value={bmiForm.weight}
              onChange={(event) => setBmiForm({ ...bmiForm, weight: event.target.value })}
            />
            <input
              className="site-input"
              type="number"
              placeholder="Height (cm)"
              value={bmiForm.height}
              onChange={(event) => setBmiForm({ ...bmiForm, height: event.target.value })}
            />
            <select
              className="site-input"
              value={bmiForm.gender}
              onChange={(event) => setBmiForm({ ...bmiForm, gender: event.target.value })}
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <select
              className="site-input"
              value={bmiForm.goal}
              onChange={(event) => setBmiForm({ ...bmiForm, goal: event.target.value })}
            >
              <option>Weight Loss</option>
              <option>Weight Gain</option>
              <option>Muscle Gain</option>
              <option>Maintain</option>
              <option>Athletic Performance</option>
            </select>
            <select
              className="site-input"
              value={bmiForm.dietPreference}
              onChange={(event) =>
                setBmiForm({ ...bmiForm, dietPreference: event.target.value })
              }
            >
              <option>Pure Veg</option>
              <option>Non Veg</option>
            </select>
            <div className="card bmi-card">
              <p className="bmi-number">{bmiValue || "--"}</p>
              <p>{bmiCategory.label}</p>
              <div className="bmi-bar">
                <span style={{ width: bmiCategory.width, background: bmiCategory.color }} />
              </div>
            </div>
            <RippleButton className="primary-button" type="submit" disabled={loading === "diet"}>
              {loading === "diet" ? "Generating..." : "Generate Diet Plan"}
            </RippleButton>
          </form>

          <div className="ai-results">
            {loading === "diet" && (
              <div className="skeleton-grid">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="card skeleton-card" />
                ))}
              </div>
            )}

            {dietResult && loading !== "diet" && (
              <>
                <div className="card macro-card">
                  <h3>Daily Calories</h3>
                  <p className="macro-calories">{dietResult.dailyCalories}</p>
                  <div className="macro-bars">
                    {Object.entries(dietResult.macros || {}).map(([key, value]) => (
                      <div key={key} className="macro-row">
                        <span>{key}</span>
                        <div className="macro-track">
                          <span style={{ width: `${Math.min(Number(value), 220) / 2.2}%` }} />
                        </div>
                        <strong>{value}g</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="meal-grid">
                  {Object.entries(dietResult.meals || {}).map(([mealType, meal]) => (
                    <article key={mealType} className="card meal-card">
                      <p className="section-eyebrow">{mealType}</p>
                      <h3>{meal.title}</h3>
                      <ul>
                        {(meal.items || []).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <div className="card ai-note-card">
                  <p>
                    <strong>Meal Preference:</strong> {bmiForm.dietPreference}
                  </p>
                  <p>
                    <strong>Hydration Tip:</strong> {dietResult.hydrationTip}
                  </p>
                  <p>
                    <strong>Motivation:</strong> {dietResult.motivation}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {activeTab === "plan" && (
        <div className="ai-layout">
          <form className="card ai-form" onSubmit={requestPlanAdvice}>
            <select
              className="site-input"
              value={planForm.goal}
              onChange={(event) => setPlanForm({ ...planForm, goal: event.target.value })}
            >
              <option>Weight Loss</option>
              <option>Weight Gain</option>
              <option>Muscle Gain</option>
              <option>Maintain</option>
              <option>Athletic Performance</option>
            </select>
            <select
              className="site-input"
              value={planForm.level}
              onChange={(event) => setPlanForm({ ...planForm, level: event.target.value })}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
            <label className="slider-label">
              Days per week: <strong>{planForm.days}</strong>
              <input
                type="range"
                min="1"
                max="7"
                value={planForm.days}
                onChange={(event) => setPlanForm({ ...planForm, days: event.target.value })}
              />
            </label>
            <label className="slider-label">
              Budget per month: <strong>Rs {planForm.budget}</strong>
              <input
                type="range"
                min="500"
                max="10000"
                step="100"
                value={planForm.budget}
                onChange={(event) => setPlanForm({ ...planForm, budget: event.target.value })}
              />
            </label>
            <input
              className="site-input"
              placeholder="Injuries or limitations (optional)"
              value={planForm.injuries}
              onChange={(event) => setPlanForm({ ...planForm, injuries: event.target.value })}
            />
            <RippleButton className="primary-button" type="submit" disabled={loading === "plan"}>
              {loading === "plan" ? "Generating..." : "Recommend My Plan"}
            </RippleButton>
          </form>

          <div className="ai-results">
            {loading === "plan" && (
              <div className="skeleton-grid">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="card skeleton-card" />
                ))}
              </div>
            )}

            {planResult && loading !== "plan" && (
              <>
                <div className="card recommendation-card">
                  <p className="section-eyebrow">Recommended Plan</p>
                  <h3>{planResult.recommendedPlan}</h3>
                  <p>{planResult.why}</p>
                </div>

                <div className="card schedule-card">
                  <h3>4-Week Schedule</h3>
                  <div className="schedule-table">
                    {(planResult.schedule || []).map((week) => (
                      <div key={week.week} className="schedule-row">
                        <div>
                          <strong>{week.week}</strong>
                          <p>{week.focus}</p>
                        </div>
                        <ul>
                          {(week.days || []).map((day) => (
                            <li key={day}>{day}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default AIAdvisorPage;
