import express from "express";

import {
  registerUser,
  loginUser,
  adminLogin,
  getCurrentUser,
  updateProfile,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// ===========================================
// Public Routes
// ===========================================

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// Admin Login
router.post("/admin/login", adminLogin);

// ===========================================
// Private Routes
// ===========================================

// Get Logged-in User
router.get("/me", protect, getCurrentUser);

// Update Profile
router.put("/profile", protect, updateProfile);

export default router;