import User from "../models/User.js";
import { hashPassword, issueToken, sanitizeUser, verifyPassword } from "../utils/auth.js";
import { syncExcelExport } from "../utils/excelExport.js";

function validateCredentials({ name, email, password }) {
  if (!email || !password) {
    return "Email and password are required.";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters.";
  }

  if (name !== undefined && !name.trim()) {
    return "Name is required.";
  }

  return null;
}

function buildAuthResponse(user) {
  const safeUser = sanitizeUser(user);

  return {
    token: issueToken(safeUser),
    user: safeUser,
  };
}

export async function signup(request, response) {
  try {
    const { name, email, password } = request.body;
    const validationError = validateCredentials({ name, email, password });

    if (validationError) {
      return response.status(400).json({ message: validationError });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return response.status(409).json({ message: "An account with this email already exists." });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: hashPassword(password),
      role: "user",
    });

    await syncExcelExport();
    response.status(201).json(buildAuthResponse(user));
  } catch (error) {
    response.status(500).json({ message: "Could not create account." });
  }
}

async function loginWithRole(request, response, expectedRole) {
  const { email, password } = request.body;

  if (!email || !password) {
    return response.status(400).json({ message: "Email and password are required." });
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });

  if (!user || user.role !== expectedRole || !verifyPassword(password, user.passwordHash)) {
    return response.status(401).json({ message: "Invalid credentials." });
  }

  response.json(buildAuthResponse(user));
}

export async function loginUser(request, response) {
  try {
    await loginWithRole(request, response, "user");
  } catch (error) {
    response.status(500).json({ message: "Could not log in." });
  }
}

export async function loginAdmin(request, response) {
  try {
    await loginWithRole(request, response, "admin");
  } catch (error) {
    response.status(500).json({ message: "Could not log in." });
  }
}

export async function getCurrentUser(request, response) {
  response.json({ user: request.user });
}
