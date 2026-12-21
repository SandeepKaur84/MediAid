import express from "express";
import protect, { authorize } from "../middlewares/authMiddleware.js";
import {
  getProfile,
  getStats,
  getDoctors,
  getPatients,
  getAppointments,
} from "../controllers/adminController.js";
import { adminUpdateAppointmentStatus } from "../controllers/doctorController.js";

const router = express.Router();
router.use(protect, authorize("admin"));

router.get("/profile", getProfile);
router.get("/stats", getStats);
router.get("/doctors", getDoctors);
router.get("/patients", getPatients);
router.get("/appointments", getAppointments);
router.put("/appointments/:id/status", adminUpdateAppointmentStatus);

export default router;
