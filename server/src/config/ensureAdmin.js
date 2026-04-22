import User from "../models/User.js";
import { hashPassword } from "../utils/auth.js";
import { syncExcelExport } from "../utils/excelExport.js";

export async function ensureAdminAccount() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD?.trim();
  const name = process.env.ADMIN_NAME?.trim() || "SkyHigh Admin";

  if (!email || !password) {
    console.log("Admin bootstrap skipped. Set ADMIN_EMAIL and ADMIN_PASSWORD to enable admin login.");
    return;
  }

  const passwordHash = hashPassword(password);
  const existingUser = await User.findOne({ email });

  if (!existingUser) {
    await User.create({
      name,
      email,
      passwordHash,
      role: "admin",
    });
    await syncExcelExport();
    console.log(`Admin account created for ${email}.`);
    return;
  }

  if (existingUser.role !== "admin" || existingUser.name !== name) {
    existingUser.role = "admin";
    existingUser.name = name;
  }

  existingUser.passwordHash = passwordHash;
  await existingUser.save();
  await syncExcelExport();
  console.log(`Admin account synced for ${email}.`);
}
