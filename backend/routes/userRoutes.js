import express from "express";
import protect, { authorize } from "../middlewares/authMiddleware.js";
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, authorize("user"), getUserProfile);
router.put("/update-profile", protect, authorize("user"), updateUserProfile);

export default router;
