import Contact from "../models/Contact.js";
import { syncExcelExport } from "../utils/excelExport.js";

export async function getContacts(request, response) {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    response.json(contacts);
  } catch (error) {
    response.status(500).json({ message: "Could not fetch contacts." });
  }
}

export async function createContact(request, response) {
  try {
    const { name, email, message } = request.body;

    if (!name || !email || !message) {
      return response.status(400).json({ message: "Please fill all contact fields." });
    }

    const contact = await Contact.create({ name, email, message });
    await syncExcelExport();
    response.status(201).json({
      message: "Contact saved successfully.",
      contact,
    });
  } catch (error) {
    response.status(500).json({ message: "Could not save contact." });
  }
}
