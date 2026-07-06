import asyncHandler from "express-async-handler";
import Review from "../models/Review.js";
import Booking from "../models/Booking.js";
import Car from "../models/Car.js";

// =====================================================
// @desc    Get Reviews For A Car
// @route   GET /api/reviews/:carId
// @access  Public
// =====================================================

export const getCarReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({
    car: req.params.carId,
  })
    .populate("user", "name profileImage")
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    total: reviews.length,
    reviews,
  });
});

// =====================================================
// @desc    Add Review
// @route   POST /api/reviews
// @access  Private
// =====================================================

export const addReview = asyncHandler(async (req, res) => {
  const { bookingId, rating, comment } = req.body;

  if (!bookingId || !rating || !comment) {
    res.status(400);
    throw new Error("Please fill all required fields.");
  }

  const booking = await Booking.findById(bookingId);

  if (!booking) {
    res.status(404);
    throw new Error("Booking not found.");
  }

  if (booking.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Access denied.");
  }

  if (booking.bookingStatus !== "Completed") {
    res.status(400);
    throw new Error("You can only review completed bookings.");
  }

  const alreadyReviewed = await Review.findOne({
    booking: bookingId,
  });

  if (alreadyReviewed) {
    res.status(400);
    throw new Error("You have already reviewed this booking.");
  }

  const review = await Review.create({
    user: req.user._id,
    car: booking.car,
    booking: booking._id,
    rating,
    comment,
  });

  const reviews = await Review.find({
    car: booking.car,
  });

  const totalReviews = reviews.length;

  const averageRating =
    reviews.reduce((sum, item) => sum + item.rating, 0) /
    totalReviews;

  await Car.findByIdAndUpdate(booking.car, {
    rating: averageRating,
    totalReviews,
    $push: {
      reviews: review._id,
    },
  });

  res.status(201).json({
    success: true,
    message: "Review added successfully.",
    review,
  });
});

// =====================================================
// @desc    Delete Review
// @route   DELETE /api/reviews/:id
// @access  Private
// =====================================================

export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error("Review not found.");
  }

  if (review.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Access denied.");
  }

  await review.deleteOne();

  res.json({
    success: true,
    message: "Review deleted successfully.",
  });
});