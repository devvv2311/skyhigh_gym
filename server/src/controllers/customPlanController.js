import CustomPlan from "../models/CustomPlan.js";
import { syncExcelExport } from "../utils/excelExport.js";

export async function getCustomPlans(request, response) {
  try {
    const customPlans = await CustomPlan.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 });
    response.json(customPlans);
  } catch (error) {
    response.status(500).json({ message: "Could not fetch custom plans." });
  }
}

export async function getMyCustomPlans(request, response) {
  try {
    const customPlans = await CustomPlan.find({ user: request.user.id })
      .populate("user", "name email role")
      .sort({ createdAt: -1 });
    response.json(customPlans);
  } catch (error) {
    response.status(500).json({ message: "Could not fetch your custom plans." });
  }
}

export async function createCustomPlan(request, response) {
  try {
    const { baseplan, addons, duration, totalPrice } = request.body;

    if (!baseplan || !duration || totalPrice === undefined) {
      return response.status(400).json({ message: "Please send valid custom plan data." });
    }

    const customPlan = await CustomPlan.create({
      user: request.user.id,
      baseplan,
      addons: Array.isArray(addons) ? addons : [],
      duration,
      totalPrice,
      email: request.user.email,
    });

    await syncExcelExport();
    response.status(201).json(customPlan);
  } catch (error) {
    response.status(500).json({ message: "Could not save custom plan." });
  }
}
