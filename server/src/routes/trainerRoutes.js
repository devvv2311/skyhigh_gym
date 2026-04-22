import express from "express";
import {
  createTrainer,
  deleteTrainer,
  getTrainers,
  updateTrainer,
} from "../controllers/trainerController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { uploadTrainerImage } from "../middleware/upload.js";

const router = express.Router();

router.get("/", getTrainers);
router.post("/", requireAuth, requireAdmin, uploadTrainerImage, createTrainer);
router.put("/:id", requireAuth, requireAdmin, uploadTrainerImage, updateTrainer);
router.delete("/:id", requireAuth, requireAdmin, deleteTrainer);

export default router;
