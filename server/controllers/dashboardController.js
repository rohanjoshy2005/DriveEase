import asyncHandler from "express-async-handler";

import User from "../models/User.js";
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";

// =======================================================
// @desc    Dashboard Statistics
// @route   GET /api/dashboard
// @access  Admin
// =======================================================

export const getDashboardStats = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();

  const totalCars = await Car.countDocuments();

  const totalBookings = await Booking.countDocuments();

  const availableCars = await Car.countDocuments({
    available: true,
  });

  const featuredCars = await Car.countDocuments({
    featured: true,
  });

  const pendingBookings = await Booking.countDocuments({
    bookingStatus: "Pending",
  });

  const completedBookings = await Booking.countDocuments({
    bookingStatus: "Completed",
  });

  const revenueResult = await Booking.aggregate([
    {
      $match: {
        paymentStatus: "Paid",
      },
    },
    {
      $group: {
        _id: null,
        totalRevenue: {
          $sum: "$totalAmount",
        },
      },
    },
  ]);

  const totalRevenue =
    revenueResult.length > 0
      ? revenueResult[0].totalRevenue
      : 0;

  const latestBookings = await Booking.find()
    .populate("user", "name")
    .populate("car", "name")
    .sort({
      createdAt: -1,
    })
    .limit(5);

  res.json({
    success: true,

    stats: {
      totalUsers,
      totalCars,
      totalBookings,
      availableCars,
      featuredCars,
      pendingBookings,
      completedBookings,
      totalRevenue,
    },

    latestBookings,
  });
});