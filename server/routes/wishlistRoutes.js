import express from "express";

import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../controllers/wishlistController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Get Wishlist
router.get("/", protect, getWishlist);

// Add To Wishlist
router.post("/:carId", protect, addToWishlist);

// Remove From Wishlist
router.delete("/:carId", protect, removeFromWishlist);

export default router;