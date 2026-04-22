import express from "express";
import {
  createCustomPlan,
  getCustomPlans,
  getMyCustomPlans,
} from "../controllers/customPlanController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/mine", requireAuth, getMyCustomPlans);
router.get("/", requireAuth, requireAdmin, getCustomPlans);
router.post("/", requireAuth, createCustomPlan);

export default router;
