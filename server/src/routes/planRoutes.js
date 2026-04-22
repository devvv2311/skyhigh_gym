import express from "express";
import { createPlan, deletePlan, getPlans, updatePlan } from "../controllers/planController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getPlans);
router.post("/", requireAuth, requireAdmin, createPlan);
router.put("/:id", requireAuth, requireAdmin, updatePlan);
router.delete("/:id", requireAuth, requireAdmin, deletePlan);

export default router;
