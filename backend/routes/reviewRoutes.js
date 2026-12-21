import express from "express";
import protect, { authorize } from "../middlewares/authMiddleware.js";
import { addReview, getDoctorReviews, getRatingSummary } from "../controllers/reviewController.js";

const router = express.Router();

router.get("/summary", getRatingSummary);
router.get("/doctor/:doctorId", getDoctorReviews);
router.post("/", protect, authorize("user"), addReview);

export default router;
