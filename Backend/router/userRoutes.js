import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  deleteProfileController,
  updateProfileController,
  getProfileController,
} from "../controllers/userController.js";

const router = express.Router();

// Profile Routes
router.get("/profile", protect, getProfileController);
router.put("/profile", protect, updateProfileController);
router.delete("/profile", protect, deleteProfileController);

export default router;
