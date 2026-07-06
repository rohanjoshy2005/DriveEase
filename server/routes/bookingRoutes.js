import express from "express";

import {
  createBooking,
  getUserBookings,
  getAllBookings,
  cancelBooking,
  updateBookingStatus,
} from "../controllers/bookingController.js";

import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

// ============================================
// User Routes
// ============================================

// Create Booking
router.post("/", protect, createBooking);

// My Bookings
router.get("/my", protect, getUserBookings);

// Delete / Cancel Booking
router.delete("/:id", protect, cancelBooking);

// ============================================
// Admin Routes
// ============================================

// Get All Bookings
router.get("/", protect, adminOnly, getAllBookings);

// Update Booking Status
router.put(
  "/:id/status",
  protect,
  adminOnly,
  updateBookingStatus
);

export default router;