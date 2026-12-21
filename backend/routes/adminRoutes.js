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
import { getMessages, markMessageRead, deleteMessage } from "../controllers/contactController.js";

const router = express.Router();
router.use(protect, authorize("admin"));

router.get("/profile", getProfile);
router.get("/stats", getStats);
router.get("/doctors", getDoctors);
router.get("/patients", getPatients);
router.get("/appointments", getAppointments);
router.put("/appointments/:id/status", adminUpdateAppointmentStatus);
router.get("/messages", getMessages);
router.patch("/messages/:id/read", markMessageRead);
router.delete("/messages/:id", deleteMessage);

export default router;
