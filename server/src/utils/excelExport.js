import fs from "fs/promises";
import os from "os";
import path from "path";
import Contact from "../models/Contact.js";
import CustomPlan from "../models/CustomPlan.js";
import Plan from "../models/Plan.js";
import Trainer from "../models/Trainer.js";
import User from "../models/User.js";

const exportDir = path.join(os.tmpdir(), "skyhigh-gym-exports");
const exportFilePath = path.join(exportDir, "skyhigh-data.xls");

function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildWorksheet(name, headers, rows) {
  const headerXml = headers
    .map(
      (header) =>
        `<Cell ss:StyleID="header"><Data ss:Type="String">${escapeXml(header)}</Data></Cell>`
    )
    .join("");

  const rowXml = rows
    .map((row) => {
      const cells = row
        .map((cell) => `<Cell><Data ss:Type="String">${escapeXml(cell)}</Data></Cell>`)
        .join("");

      return `<Row>${cells}</Row>`;
    })
    .join("");

  return `<Worksheet ss:Name="${escapeXml(name)}"><Table><Row>${headerXml}</Row>${rowXml}</Table></Worksheet>`;
}

function serializeWorkbook(sheets) {
  return `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <Styles>
  <Style ss:ID="header">
   <Font ss:Bold="1" ss:Color="#FFFFFF"/>
   <Interior ss:Color="#161616" ss:Pattern="Solid"/>
  </Style>
 </Styles>
 ${sheets.join("")}
</Workbook>`;
}

async function buildWorkbookXml() {
  const [plans, trainers, contacts, customPlans, users] = await Promise.all([
    Plan.find().sort({ createdAt: -1 }).lean(),
    Trainer.find().sort({ createdAt: -1 }).lean(),
    Contact.find().sort({ createdAt: -1 }).lean(),
    CustomPlan.find().populate("user", "name email role").sort({ createdAt: -1 }).lean(),
    User.find().select("name email role createdAt").sort({ createdAt: -1 }).lean(),
  ]);

  return serializeWorkbook([
    buildWorksheet(
      "Plans",
      ["Name", "Price", "Features", "Created At"],
      plans.map((plan) => [
        plan.name,
        plan.price,
        (plan.features || []).join(", "),
        new Date(plan.createdAt).toLocaleString("en-IN"),
      ])
    ),
    buildWorksheet(
      "Trainers",
      ["Name", "Expertise", "Image", "Created At"],
      trainers.map((trainer) => [
        trainer.name,
        trainer.expertise,
        trainer.image,
        new Date(trainer.createdAt).toLocaleString("en-IN"),
      ])
    ),
    buildWorksheet(
      "Messages",
      ["Name", "Email", "Message", "Created At"],
      contacts.map((contact) => [
        contact.name,
        contact.email,
        contact.message,
        new Date(contact.createdAt).toLocaleString("en-IN"),
      ])
    ),
    buildWorksheet(
      "Custom Plans",
      ["User Name", "User Email", "Role", "Base Plan", "Add-ons", "Duration", "Total Price", "Created At"],
      customPlans.map((plan) => [
        plan.user?.name || "",
        plan.email,
        plan.user?.role || "user",
        plan.baseplan,
        (plan.addons || []).join(", "),
        plan.duration,
        plan.totalPrice,
        new Date(plan.createdAt).toLocaleString("en-IN"),
      ])
    ),
    buildWorksheet(
      "Users",
      ["Name", "Email", "Role", "Created At"],
      users.map((user) => [
        user.name,
        user.email,
        user.role,
        new Date(user.createdAt).toLocaleString("en-IN"),
      ])
    ),
  ]);
}

export async function syncExcelExport() {
  const xml = await buildWorkbookXml();
  try {
    await fs.mkdir(exportDir, { recursive: true });
    await fs.writeFile(exportFilePath, xml, "utf8");
  } catch (error) {
    console.warn(`Excel sync skipped: ${error.message}`);
  }

  return exportFilePath;
}

export async function getExcelExportBuffer() {
  const xml = await buildWorkbookXml();
  return Buffer.from(xml, "utf8");
}

export function getExcelExportPath() {
  return exportFilePath;
}
