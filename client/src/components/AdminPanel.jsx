import { useState } from "react";
import RippleButton from "./RippleButton";
import { getStoredAuth } from "../utils/auth";
import { resolveAssetUrl } from "../utils/api";
import { formatDate } from "../utils/format";
import "./AdminPanel.css";

const tabs = ["Overview", "Plans", "Trainers", "Messages", "Custom Plans"];

const emptyPlan = { name: "", price: "", features: "" };
const emptyTrainer = { name: "", expertise: "", imageFile: null };

function StatCard({ label, value, note }) {
  return (
    <article className="card admin-stat-card">
      <p className="admin-stat-label">{label}</p>
      <h3>{value}</h3>
      <p className="admin-stat-note">{note}</p>
    </article>
  );
}

function EmptyState({ text }) {
  return (
    <div className="card admin-empty-state">
      <p>{text}</p>
    </div>
  );
}

function AdminPanel({
  plans,
  trainers,
  messages,
  customPlans,
  loading,
  onRefresh,
  onPlanSubmit,
  onPlanUpdate,
  onPlanDelete,
  onTrainerSubmit,
  onTrainerUpdate,
  onTrainerDelete,
  onStatus,
}) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [planForm, setPlanForm] = useState(emptyPlan);
  const [trainerForm, setTrainerForm] = useState(emptyTrainer);
  const [editingPlanId, setEditingPlanId] = useState("");
  const [editingTrainerId, setEditingTrainerId] = useState("");
  const [saving, setSaving] = useState("");

  const downloadExcel = async () => {
    try {
      const auth = getStoredAuth();
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5001/api"}/admin/export/excel`,
        {
          headers: {
            Authorization: `Bearer ${auth?.token || ""}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Could not create Excel export.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "skyhigh-data.xls";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error) {
      onStatus("error", "Could not download the Excel export right now.");
    }
  };

  const deletePlan = async (planId) => {
    try {
      await onPlanDelete(planId);
    } catch (error) {
      onStatus("error", "Could not delete the plan right now.");
    }
  };

  const deleteTrainer = async (trainerId) => {
    try {
      await onTrainerDelete(trainerId);
    } catch (error) {
      onStatus("error", "Could not delete the trainer right now.");
    }
  };

  const submitPlan = async (event) => {
    event.preventDefault();

    if (!planForm.name || !planForm.price || !planForm.features) {
      onStatus("error", "Please complete all plan fields.");
      return;
    }

    setSaving("plan");

    try {
      const payload = {
        name: planForm.name,
        price: Number(planForm.price),
        features: planForm.features
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      };

      if (editingPlanId) {
        await onPlanUpdate(editingPlanId, payload);
      } else {
        await onPlanSubmit(payload);
      }

      setPlanForm(emptyPlan);
      setEditingPlanId("");
    } catch (error) {
      onStatus(
        "error",
        editingPlanId ? "Could not update plan right now." : "Could not add plan right now."
      );
    } finally {
      setSaving("");
    }
  };

  const submitTrainer = async (event) => {
    event.preventDefault();

    if (!trainerForm.name || !trainerForm.expertise || (!editingTrainerId && !trainerForm.imageFile)) {
      onStatus("error", "Please complete all trainer fields and upload a trainer image.");
      return;
    }

    setSaving("trainer");

    try {
      const formData = new FormData();

      formData.append("name", trainerForm.name);
      formData.append("expertise", trainerForm.expertise);

      if (trainerForm.imageFile) {
        formData.append("image", trainerForm.imageFile);
      }

      if (editingTrainerId) {
        await onTrainerUpdate(editingTrainerId, formData);
      } else {
        await onTrainerSubmit(formData);
      }

      setTrainerForm(emptyTrainer);
      setEditingTrainerId("");
    } catch (error) {
      onStatus(
        "error",
        editingTrainerId ? "Could not update trainer right now." : "Could not add trainer right now."
      );
    } finally {
      setSaving("");
    }
  };

  const startPlanEdit = (plan) => {
    setEditingPlanId(plan._id);
    setPlanForm({
      name: plan.name,
      price: String(plan.price),
      features: plan.features.join(", "),
    });
    setActiveTab("Plans");
  };

  const cancelPlanEdit = () => {
    setEditingPlanId("");
    setPlanForm(emptyPlan);
  };

  const startTrainerEdit = (trainer) => {
    setEditingTrainerId(trainer._id);
    setTrainerForm({
      name: trainer.name,
      expertise: trainer.expertise,
      imageFile: null,
    });
    setActiveTab("Trainers");
  };

  const cancelTrainerEdit = () => {
    setEditingTrainerId("");
    setTrainerForm(emptyTrainer);
  };

  return (
    <div className="admin-panel">
      <div className="admin-toolbar">
        <div className="admin-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`admin-tab ${activeTab === tab ? "admin-tab-active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <RippleButton className="secondary-button" onClick={onRefresh} disabled={loading}>
          {loading ? "Refreshing..." : "Refresh Data"}
        </RippleButton>
      </div>

      {activeTab === "Overview" && (
        <div className="admin-overview">
          <div className="admin-stats-grid">
            <StatCard
              label="Saved Plans"
              value={plans.length}
              note="Membership options stored in MongoDB."
            />
            <StatCard
              label="Saved Trainers"
              value={trainers.length}
              note="Trainer profiles available to the site."
            />
            <StatCard
              label="Contact Messages"
              value={messages.length}
              note="Messages submitted from the contact page."
            />
            <StatCard
              label="Custom Plan Requests"
              value={customPlans.length}
              note="Membership customization requests from users."
            />
          </div>

          <div className="card admin-export-card">
            <div>
              <h3>Quick Data Access</h3>
              <p>Download the stored records as one Excel workbook directly from the admin panel.</p>
            </div>
            <div className="admin-export-actions">
              <button type="button" className="secondary-button" onClick={downloadExcel}>
                Download Excel Workbook
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === "Plans" && (
        <div className="admin-section-stack">
          <form className="card admin-form" onSubmit={submitPlan}>
            <h3>{editingPlanId ? "Edit Membership Plan" : "Add Membership Plan"}</h3>
            <input
              className="site-input"
              placeholder="Plan name"
              value={planForm.name}
              onChange={(event) => setPlanForm({ ...planForm, name: event.target.value })}
            />
            <input
              className="site-input"
              type="number"
              placeholder="Monthly price"
              value={planForm.price}
              onChange={(event) => setPlanForm({ ...planForm, price: event.target.value })}
            />
            <textarea
              className="site-input site-textarea"
              placeholder="Feature 1, Feature 2, Feature 3"
              value={planForm.features}
              onChange={(event) => setPlanForm({ ...planForm, features: event.target.value })}
            />
            <RippleButton className="primary-button" type="submit" disabled={saving === "plan"}>
              {saving === "plan"
                ? "Saving..."
                : editingPlanId
                  ? "Save Plan Changes"
                  : "Add Plan"}
            </RippleButton>
            {editingPlanId && (
              <button type="button" className="secondary-button" onClick={cancelPlanEdit}>
                Cancel Edit
              </button>
            )}
          </form>

          <div className="admin-list-header">
            <h3>Saved Plans</h3>
            <button type="button" className="secondary-button" onClick={downloadExcel}>
              Download Excel
            </button>
          </div>

          <div className="admin-data-grid">
            {plans.length ? (
              plans.map((plan) => (
                <article key={plan._id} className="card admin-data-card">
                  <div className="admin-data-head">
                    <div>
                      <h3>{plan.name}</h3>
                      <p>Rs {plan.price} per month</p>
                    </div>
                    <span>{formatDate(plan.createdAt)}</span>
                  </div>
                  <ul className="admin-tag-list">
                    {plan.features.map((feature) => (
                      <li key={`${plan._id}-${feature}`}>{feature}</li>
                    ))}
                  </ul>
                  <div className="admin-card-actions">
                    <button
                      type="button"
                      className="secondary-button"
                      onClick={() => startPlanEdit(plan)}
                    >
                      Edit Plan
                    </button>
                    <button
                      type="button"
                      className="secondary-button admin-delete-button"
                      onClick={() => deletePlan(plan._id)}
                    >
                      Delete Plan
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <EmptyState text="No plans stored in MongoDB yet." />
            )}
          </div>
        </div>
      )}

      {activeTab === "Trainers" && (
        <div className="admin-section-stack">
          <form className="card admin-form" onSubmit={submitTrainer}>
            <h3>{editingTrainerId ? "Edit Trainer" : "Add Trainer"}</h3>
            <input
              className="site-input"
              placeholder="Trainer name"
              value={trainerForm.name}
              onChange={(event) => setTrainerForm({ ...trainerForm, name: event.target.value })}
            />
            <input
              className="site-input"
              placeholder="Expertise"
              value={trainerForm.expertise}
              onChange={(event) =>
                setTrainerForm({ ...trainerForm, expertise: event.target.value })
              }
            />
            <input
              className="site-input admin-file-input"
              type="file"
              accept="image/*"
              onChange={(event) =>
                setTrainerForm({
                  ...trainerForm,
                  imageFile: event.target.files?.[0] || null,
                })
              }
            />
            <p className="admin-helper-text">
              {editingTrainerId
                ? "Upload a new image only if you want to replace the current trainer photo."
                : "Upload a trainer image from your computer."}
            </p>
            <RippleButton
              className="primary-button"
              type="submit"
              disabled={saving === "trainer"}
            >
              {saving === "trainer"
                ? "Saving..."
                : editingTrainerId
                  ? "Save Trainer Changes"
                  : "Add Trainer"}
            </RippleButton>
            {editingTrainerId && (
              <button type="button" className="secondary-button" onClick={cancelTrainerEdit}>
                Cancel Edit
              </button>
            )}
          </form>

          <div className="admin-list-header">
            <h3>Saved Trainers</h3>
            <button type="button" className="secondary-button" onClick={downloadExcel}>
              Download Excel
            </button>
          </div>

          <div className="admin-data-grid">
            {trainers.length ? (
              trainers.map((trainer) => (
                <article key={trainer._id} className="card admin-data-card">
                  <div className="admin-data-head">
                    <div>
                      <h3>{trainer.name}</h3>
                      <p>{trainer.expertise}</p>
                    </div>
                    <span>{formatDate(trainer.createdAt)}</span>
                  </div>
                  <a
                    href={resolveAssetUrl(trainer.image)}
                    target="_blank"
                    rel="noreferrer"
                    className="admin-link"
                  >
                    Open trainer image
                  </a>
                  <img
                    src={resolveAssetUrl(trainer.image)}
                    alt={trainer.name}
                    className="admin-trainer-preview"
                  />
                  <div className="admin-card-actions">
                    <button
                      type="button"
                      className="secondary-button"
                      onClick={() => startTrainerEdit(trainer)}
                    >
                      Edit Trainer
                    </button>
                    <button
                      type="button"
                      className="secondary-button admin-delete-button"
                      onClick={() => deleteTrainer(trainer._id)}
                    >
                      Delete Trainer
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <EmptyState text="No trainers stored in MongoDB yet." />
            )}
          </div>
        </div>
      )}

      {activeTab === "Messages" && (
        <div className="admin-section-stack">
          <div className="admin-list-header">
            <h3>Contact Messages</h3>
            <button type="button" className="secondary-button" onClick={downloadExcel}>
              Download Excel
            </button>
          </div>

          <div className="admin-data-grid">
            {messages.length ? (
              messages.map((message) => (
                <article key={message._id} className="card admin-data-card">
                  <div className="admin-data-head">
                    <div>
                      <h3>{message.name}</h3>
                      <p>{message.email}</p>
                    </div>
                    <span>{formatDate(message.createdAt)}</span>
                  </div>
                  <p className="message-body">{message.message}</p>
                </article>
              ))
            ) : (
              <EmptyState text="No contact submissions yet." />
            )}
          </div>
        </div>
      )}

      {activeTab === "Custom Plans" && (
        <div className="admin-section-stack">
          <div className="admin-list-header">
            <h3>Custom Plan Requests</h3>
            <button type="button" className="secondary-button" onClick={downloadExcel}>
              Download Excel
            </button>
          </div>

          <div className="admin-data-grid">
            {customPlans.length ? (
              customPlans.map((plan) => (
                <article key={plan._id} className="card admin-data-card">
                  <div className="admin-data-head">
                    <div>
                      <h3>{plan.baseplan}</h3>
                      <p>{plan.user?.name || "Unknown user"}</p>
                    </div>
                    <span>{formatDate(plan.createdAt)}</span>
                  </div>
                  <p className="admin-data-line">
                    Member email: <strong>{plan.user?.email || plan.email}</strong>
                  </p>
                  <p className="admin-data-line">
                    Account role: <strong>{plan.user?.role || "user"}</strong>
                  </p>
                  <p className="admin-data-line">
                    Duration: <strong>{plan.duration}</strong>
                  </p>
                  <p className="admin-data-line">
                    Total price: <strong>Rs {plan.totalPrice}</strong>
                  </p>
                  <ul className="admin-tag-list">
                    {plan.addons?.length ? (
                      plan.addons.map((addon) => <li key={`${plan._id}-${addon}`}>{addon}</li>)
                    ) : (
                      <li>No add-ons selected</li>
                    )}
                  </ul>
                </article>
              ))
            ) : (
              <EmptyState text="No custom plan requests stored yet." />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
