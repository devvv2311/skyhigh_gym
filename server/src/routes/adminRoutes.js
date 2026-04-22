import express from "express";
import { downloadExcelExport } from "../controllers/adminExportController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/export/excel", requireAuth, requireAdmin, downloadExcelExport);

export default router;
