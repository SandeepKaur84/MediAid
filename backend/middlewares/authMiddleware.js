import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import Admin from "../models/Admin.js";

const modelByRole = { user: User, doctor: Doctor, admin: Admin };

// Verifies the JWT and attaches the account (req.user) and its role (req.role).
const protect = async (req, res, next) => {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    const decoded = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    const role = decoded.role || "user";
    const Model = modelByRole[role];
    const account = Model && (await Model.findById(decoded.id));
    if (!account) return res.status(401).json({ message: "Account not found" });

    req.user = account;
    req.role = role;
    next();
  } catch {
    res.status(401).json({ message: "Not authorized, token failed" });
  }
};

// Use after `protect`: restricts a route to the given roles.
export const authorize =
  (...roles) =>
  (req, res, next) =>
    roles.includes(req.role)
      ? next()
      : res.status(403).json({ message: "Forbidden" });

export default protect;
