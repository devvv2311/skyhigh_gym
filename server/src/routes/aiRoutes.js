import express from "express";
import { generateDietPlan, recommendPlan } from "../controllers/aiController.js";

const router = express.Router();

router.post("/diet", generateDietPlan);
router.post("/plan", recommendPlan);

export default router;

