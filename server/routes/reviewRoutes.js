import express from "express";

import {
  getCarReviews,
  addReview,
  deleteReview,
} from "../controllers/reviewController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Public
router.get("/:carId", getCarReviews);

// Private
router.post("/", protect, addReview);

router.delete("/:id", protect, deleteReview);

export default router;