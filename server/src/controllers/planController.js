import Plan from "../models/Plan.js";
import { syncExcelExport } from "../utils/excelExport.js";

export async function getPlans(request, response) {
  try {
    const plans = await Plan.find().sort({ createdAt: -1 });
    response.json(plans);
  } catch (error) {
    response.status(500).json({ message: "Could not fetch plans." });
  }
}

export async function createPlan(request, response) {
  try {
    const { name, price, features } = request.body;

    if (!name || price === undefined || !Array.isArray(features) || !features.length) {
      return response.status(400).json({ message: "Please send valid plan data." });
    }

    const plan = await Plan.create({ name, price, features });
    await syncExcelExport();
    response.status(201).json(plan);
  } catch (error) {
    response.status(500).json({ message: "Could not create plan." });
  }
}

export async function updatePlan(request, response) {
  try {
    const { id } = request.params;
    const { name, price, features } = request.body;

    if (!name || price === undefined || !Array.isArray(features) || !features.length) {
      return response.status(400).json({ message: "Please send valid plan data." });
    }

    const plan = await Plan.findByIdAndUpdate(
      id,
      { name, price, features },
      { new: true, runValidators: true }
    );

    if (!plan) {
      return response.status(404).json({ message: "Plan not found." });
    }

    await syncExcelExport();
    response.json(plan);
  } catch (error) {
    response.status(500).json({ message: "Could not update plan." });
  }
}

export async function deletePlan(request, response) {
  try {
    const { id } = request.params;
    const deletedPlan = await Plan.findByIdAndDelete(id);

    if (!deletedPlan) {
      return response.status(404).json({ message: "Plan not found." });
    }

    await syncExcelExport();
    response.json({ message: "Plan deleted successfully." });
  } catch (error) {
    response.status(500).json({ message: "Could not delete plan." });
  }
}
