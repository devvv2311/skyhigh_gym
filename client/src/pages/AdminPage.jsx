import { useEffect, useState } from "react";
import SectionIntro from "../components/SectionIntro";
import AdminPanel from "../components/AdminPanel";
import { api } from "../utils/api";
import "./AdminPage.css";

function AdminPage() {
  const [plans, setPlans] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [customPlans, setCustomPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ type: "", message: "" });

  const loadAdminData = async () => {
    setLoading(true);

    try {
      const [plansData, trainersData, messagesData, customPlansData] = await Promise.all([
        api.get("/plans"),
        api.get("/trainers"),
        api.get("/contact"),
        api.get("/custom-plans"),
      ]);

      setPlans(plansData);
      setTrainers(trainersData);
      setMessages(messagesData);
      setCustomPlans(customPlansData);
    } catch (error) {
      console.error("Could not fetch admin data.", error);
      setStatus({ type: "error", message: "Could not load admin data right now." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const addPlan = async (planData) => {
    await api.post("/plans", planData);
    await loadAdminData();
    setStatus({ type: "success", message: "Plan added successfully." });
  };

  const updatePlan = async (planId, planData) => {
    await api.put(`/plans/${planId}`, planData);
    await loadAdminData();
    setStatus({ type: "success", message: "Plan updated successfully." });
  };

  const removePlan = async (planId) => {
    await api.delete(`/plans/${planId}`);
    await loadAdminData();
    setStatus({ type: "success", message: "Plan deleted successfully." });
  };

  const addTrainer = async (trainerData) => {
    await api.postForm("/trainers", trainerData);
    await loadAdminData();
    setStatus({ type: "success", message: "Trainer added successfully." });
  };

  const updateTrainer = async (trainerId, trainerData) => {
    await api.putForm(`/trainers/${trainerId}`, trainerData);
    await loadAdminData();
    setStatus({ type: "success", message: "Trainer updated successfully." });
  };

  const removeTrainer = async (trainerId) => {
    await api.delete(`/trainers/${trainerId}`);
    await loadAdminData();
    setStatus({ type: "success", message: "Trainer deleted successfully." });
  };

  return (
    <section className="page-section page-container">
      <SectionIntro
        eyebrow="Admin Panel"
        title="A simple admin space for plans, trainers, custom requests, and incoming messages."
        description="Browse the MongoDB-backed records directly from the UI, refresh them on demand, and export each section as JSON when needed."
      />

      {status.message && (
        <div
          className={`admin-status card ${
            status.type === "success" ? "admin-status-success" : "admin-status-error"
          }`}
        >
          {status.message}
        </div>
      )}

      <AdminPanel
        plans={plans}
        trainers={trainers}
        messages={messages}
        customPlans={customPlans}
        loading={loading}
        onRefresh={loadAdminData}
        onPlanSubmit={addPlan}
        onPlanUpdate={updatePlan}
        onPlanDelete={removePlan}
        onTrainerSubmit={addTrainer}
        onTrainerUpdate={updateTrainer}
        onTrainerDelete={removeTrainer}
        onStatus={(type, message) => setStatus({ type, message })}
      />
    </section>
  );
}

export default AdminPage;
