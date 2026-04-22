import express from "express";
import {
  getCurrentUser,
  loginAdmin,
  loginUser,
  signup,
} from "../controllers/authController.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", loginUser);
router.post("/admin/login", loginAdmin);
router.get("/me", requireAuth, getCurrentUser);

export default router;
