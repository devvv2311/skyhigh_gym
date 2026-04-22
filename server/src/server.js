import dotenv from "dotenv";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";
import { ensureAdminAccount } from "./config/ensureAdmin.js";
import { ensureDefaultPlans } from "./config/seedPlans.js";
import { ensureDefaultTrainers } from "./config/seedTrainers.js";

dotenv.config();

const port = process.env.PORT || 5000;

async function startServer() {
  await connectDatabase();
  await ensureAdminAccount();
  await ensureDefaultPlans();
  await ensureDefaultTrainers();

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

startServer();
