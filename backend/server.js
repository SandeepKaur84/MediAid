import "dotenv/config";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import connectDB from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";

for (const key of ["MONGO_URI", "JWT_SECRET"]) {
  if (!process.env[key]) {
    console.error(`❌ Missing ${key} in backend/.env`);
    process.exit(1);
  }
}

const app = express();
app.set("trust proxy", 1); // behind Render/Heroku-style proxies: use the real client IP
// Default helmet headers, minus "upgrade-insecure-requests" so a production build can
// also be tested on http://localhost. Google Fonts and data: images are allowed by defaults.
app.use(helmet({ contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } } }));

// CLIENT_URLS: comma-separated list of allowed frontend origins (defaults to the Vite dev ports).
// On Render, RENDER_EXTERNAL_URL (the service's own URL) is allowed automatically.
const allowedOrigins = [process.env.CLIENT_URLS || "http://localhost:5173,http://localhost:5174", process.env.RENDER_EXTERNAL_URL || ""]
  .join(",")
  .split(",")
  .map((s) => s.trim().replace(/\/+$/, ""))
  .filter(Boolean);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "100kb" }));

// Slow down password guessing and contact-form spam.
const limiter = (max, minutes) =>
  rateLimit({
    windowMs: minutes * 60 * 1000,
    limit: max,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message: "Too many attempts. Please try again in a few minutes." },
  });
app.use(["/api/users/login", "/api/users/register", "/api/auth"], limiter(20, 15));
app.use("/api/contact", limiter(5, 60));

app.use("/api/users", userRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/reviews", reviewRoutes);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api", (req, res) => res.status(404).json({ message: "Route not found" }));

// ---------- Serve the built websites (single-service deployment) ----------
// After `npm run build` at the repo root:
//   frontend/dist        -> /        (patient site)
//   frontend-admin/dist  -> /staff/  (admin & doctor panel)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sites = [
  { mount: "/staff", dir: path.join(root, "frontend-admin", "dist") },
  { mount: "/", dir: path.join(root, "frontend", "dist") },
];

// Hashed files in /assets never change -> cache for a year; HTML is always re-checked.
const staticOptions = {
  index: false,
  setHeaders: (res, file) =>
    res.setHeader("Cache-Control", file.includes(`${path.sep}assets${path.sep}`) ? "public, max-age=31536000, immutable" : "no-cache"),
};

for (const { mount, dir } of sites) {
  if (!existsSync(path.join(dir, "index.html"))) continue;
  const indexHtml = path.join(dir, "index.html");
  app.use(mount, express.static(dir, staticOptions));
  // Client-side routes (e.g. /doctor/doc1, /staff/admin/dashboard) get the app's index.html.
  app.get(mount === "/" ? "/{*path}" : [mount, `${mount}/{*path}`], (req, res) => {
    res.setHeader("Cache-Control", "no-cache");
    res.sendFile(indexHtml);
  });
  console.log(`🌐 Serving ${path.relative(root, dir)} at ${mount}`);
}

if (!existsSync(path.join(root, "frontend", "dist", "index.html"))) {
  app.get("/", (req, res) => res.send("API is running..."));
}

app.use((req, res) => res.status(404).json({ message: "Route not found" }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`)));
