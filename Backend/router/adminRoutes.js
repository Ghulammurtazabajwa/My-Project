import express from "express";
import { isAdmin, protect } from "../middlewares/authMiddleware.js";
import {
  deleteContact,
  getContacts,
  resolveContact,
} from "../controllers/contactController.js";
import {
  deleteUserController,
  getAllUsersController,
  getUserByIdController,
  updateUserController,
} from "../controllers/adminController.js";

const router = express.Router();

// Admin Routes
router.get("/contacts", protect, isAdmin, getContacts);
router.patch("/contacts/:id/resolve", protect, isAdmin, resolveContact);
router.delete("/contacts/:id", protect, isAdmin, deleteContact);
router.get("/users", protect, isAdmin, getAllUsersController);
router.get("/users/:id", protect, isAdmin, getUserByIdController);
router.put("/users/:id", protect, isAdmin, updateUserController);
router.delete("/users/:id", protect, isAdmin, deleteUserController);

export default router;
