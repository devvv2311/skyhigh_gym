import express from "express";
import { createContact, getContacts } from "../controllers/contactController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth, requireAdmin, getContacts);
router.post("/", createContact);

export default router;
