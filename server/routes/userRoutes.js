import express from "express";

import {
  getAllUsers,
  deleteUser,
  updateUserStatus,
} from "../controllers/userController.js";

import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

// ============================================
// Admin Only
// ============================================

// Get All Users
// GET /api/users
router.get(
  "/",
  protect,
  adminOnly,
  getAllUsers
);

// Delete User
// DELETE /api/users/:id
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteUser
);

// Block / Unblock User
// PUT /api/users/:id/status
router.put(
  "/:id/status",
  protect,
  adminOnly,
  updateUserStatus
);

export default router;