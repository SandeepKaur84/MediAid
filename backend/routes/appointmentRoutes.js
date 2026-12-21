import express from "express";
import protect, { authorize } from "../middlewares/authMiddleware.js";
import {
  bookAppointment,
  getUserAppointments,
  cancelAppointment,
} from "../controllers/appointmentController.js";

const router = express.Router();
router.use(protect, authorize("user"));

router.post("/book", bookAppointment);
router.get("/my", getUserAppointments);
router.patch("/cancel/:id", cancelAppointment);

export default router;
