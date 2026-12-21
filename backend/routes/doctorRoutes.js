import express from "express";
import protect, { authorize } from "../middlewares/authMiddleware.js";
import {
  getAllDoctors,
  getDoctorById,
  addDoctor,
  updateDoctor,
  deleteDoctor,
  getDoctorProfile,
  updateAppointmentStatus,
} from "../controllers/doctorController.js";

const router = express.Router();
const doctorOnly = [protect, authorize("doctor")];
const adminOnly = [protect, authorize("admin")];

// Logged-in doctor (declared before "/:id" so "profile" isn't treated as an id)
router.get("/profile", doctorOnly, getDoctorProfile);
router.put("/appointment/:id/status", doctorOnly, updateAppointmentStatus);

// Public
router.get("/", getAllDoctors);
router.get("/:id", getDoctorById);

// Admin
router.post("/", adminOnly, addDoctor);
router.put("/:id", adminOnly, updateDoctor);
router.delete("/:id", adminOnly, deleteDoctor);

export default router;
