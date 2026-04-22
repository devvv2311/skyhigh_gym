import Plan from "../models/Plan.js";
import { syncExcelExport } from "../utils/excelExport.js";

const defaultPlans = [
  {
    name: "Starter",
    price: 1499,
    features: ["Full gym access", "Trainer check-in", "Locker support"],
  },
  {
    name: "Pro",
    price: 2499,
    features: ["Everything in Starter", "Group classes", "Diet guidance"],
  },
  {
    name: "Transformation",
    price: 3299,
    features: ["Strength coaching", "Cardio plan", "Monthly progress review"],
  },
  {
    name: "Elite",
    price: 3999,
    features: ["Personal coach", "Recovery support", "Progress reviews"],
  },
];

export async function ensureDefaultPlans() {
  let createdAny = false;

  for (const plan of defaultPlans) {
    const existingPlan = await Plan.findOne({ name: plan.name });

    if (!existingPlan) {
      await Plan.create(plan);
      createdAny = true;
    }
  }

  if (createdAny) {
    await syncExcelExport();
    console.log("Default plans seeded.");
  }
}
