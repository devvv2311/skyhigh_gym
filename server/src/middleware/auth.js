import User from "../models/User.js";
import { verifyToken } from "../utils/auth.js";

function getBearerToken(request) {
  const header = request.headers.authorization || "";

  if (!header.startsWith("Bearer ")) {
    return null;
  }

  return header.slice(7);
}

export async function requireAuth(request, response, next) {
  try {
    const token = getBearerToken(request);

    if (!token) {
      return response.status(401).json({ message: "Authentication required." });
    }

    const payload = verifyToken(token);
    const user = await User.findById(payload.id).select("_id name email role");

    if (!user) {
      return response.status(401).json({ message: "User account no longer exists." });
    }

    request.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    };

    next();
  } catch (error) {
    response.status(401).json({ message: "Invalid or expired session." });
  }
}

export function requireAdmin(request, response, next) {
  if (!request.user || request.user.role !== "admin") {
    return response.status(403).json({ message: "Admin access required." });
  }

  next();
}
