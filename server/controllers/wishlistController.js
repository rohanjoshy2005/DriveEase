import asyncHandler from "express-async-handler";
import Wishlist from "../models/Wishlist.js";
import Car from "../models/Car.js";

// ======================================================
// @desc    Get User Wishlist
// @route   GET /api/wishlist
// @access  Private
// ======================================================

export const getWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.find({
    user: req.user._id,
  })
    .populate("car")
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    total: wishlist.length,
    wishlist,
  });
});

// ======================================================
// @desc    Add Car To Wishlist
// @route   POST /api/wishlist/:carId
// @access  Private
// ======================================================

export const addToWishlist = asyncHandler(async (req, res) => {
  const { carId } = req.params;

  const car = await Car.findById(carId);

  if (!car) {
    res.status(404);
    throw new Error("Car not found.");
  }

  const exists = await Wishlist.findOne({
    user: req.user._id,
    car: carId,
  });

  if (exists) {
    res.status(400);
    throw new Error("Car already exists in wishlist.");
  }

  const wishlist = await Wishlist.create({
    user: req.user._id,
    car: carId,
  });

  res.status(201).json({
    success: true,
    message: "Car added to wishlist.",
    wishlist,
  });
});

// ======================================================
// @desc    Remove Car From Wishlist
// @route   DELETE /api/wishlist/:carId
// @access  Private
// ======================================================

export const removeFromWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.findOne({
    user: req.user._id,
    car: req.params.carId,
  });

  if (!wishlist) {
    res.status(404);
    throw new Error("Wishlist item not found.");
  }

  await wishlist.deleteOne();

  res.json({
    success: true,
    message: "Car removed from wishlist.",
  });
});