import express from "express";
import protect from "../middlewares/authMiddleware.js";
import { adminLogin, doctorLogin, registerAdmin } from "../controllers/authController.js";

const router = express.Router();

// Authenticate only if a token was sent (needed once the first admin exists).
const optionalAuth = (req, res, next) =>
  req.headers.authorization ? protect(req, res, next) : next();

router.post("/admin/login", adminLogin);
router.post("/doctor/login", doctorLogin);
router.post("/admin/register", optionalAuth, registerAdmin);

export default router;
