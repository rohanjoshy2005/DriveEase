import express from "express";

import {
  getCars,
  getCarById,
  getFeaturedCars,
  addCar,
  updateCar,
  deleteCar,
} from "../controllers/carController.js";

import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// ============================================
// Public Routes
// ============================================

// Get Featured Cars
router.get("/featured", getFeaturedCars);

// Get All Cars
router.get("/", getCars);

// Get Single Car
router.get("/:id", getCarById);

// ============================================
// Admin Routes
// ============================================

// Add Car
router.post(
  "/",
  protect,
  adminOnly,
  upload.array("images", 10),
  addCar
);

// Update Car
router.put(
  "/:id",
  protect,
  adminOnly,
  upload.array("images", 10),
  updateCar
);

// Delete Car
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteCar
);

export default router;