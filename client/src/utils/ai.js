import { api } from "./api";

export async function getDietPlan(payload) {
  return api.post("/ai/diet", payload);
}

export async function getPlanRecommendation(payload) {
  return api.post("/ai/plan", payload);
}

export function calculateBmi(weight, height) {
  const heightInMeters = Number(height) / 100;

  if (!heightInMeters || !weight) {
    return 0;
  }

  return Number((Number(weight) / (heightInMeters * heightInMeters)).toFixed(1));
}

export function getBmiCategory(bmi) {
  if (bmi < 18.5) {
    return { label: "Underweight", color: "#facc15", width: "25%" };
  }

  if (bmi < 25) {
    return { label: "Healthy", color: "#c8f135", width: "50%" };
  }

  if (bmi < 30) {
    return { label: "Overweight", color: "#fb923c", width: "75%" };
  }

  return { label: "Obese", color: "#f87171", width: "100%" };
}
