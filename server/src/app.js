import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import adminRoutes from "./routes/adminRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import planRoutes from "./routes/planRoutes.js";
import trainerRoutes from "./routes/trainerRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import customPlanRoutes from "./routes/customPlanRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

const app = express();
const uploadsDirectory = path.resolve(process.cwd(), "uploads");

if (!fs.existsSync(uploadsDirectory)) {
  fs.mkdirSync(uploadsDirectory, { recursive: true });
}

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);
app.use(express.json());
app.use("/uploads", express.static(uploadsDirectory));

app.get("/", (request, response) => {
  response.json({ message: "SkyHigh Gym API is running." });
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/plans", planRoutes);
app.use("/api/trainers", trainerRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/custom-plans", customPlanRoutes);
app.use("/api/ai", aiRoutes);

export default app;
