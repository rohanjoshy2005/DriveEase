import asyncHandler from "express-async-handler";
import Booking from "../models/Booking.js";

// =======================================================
// @desc    Monthly Revenue Analytics
// @route   GET /api/analytics
// @access  Admin
// =======================================================

export const getAnalytics = asyncHandler(async (req, res) => {
  const monthlyRevenue = await Booking.aggregate([
    {
      $match: {
        paymentStatus: "Paid",
      },
    },

    {
      $group: {
        _id: {
          year: {
            $year: "$createdAt",
          },
          month: {
            $month: "$createdAt",
          },
        },

        revenue: {
          $sum: "$totalAmount",
        },

        bookings: {
          $sum: 1,
        },
      },
    },

    {
      $sort: {
        "_id.year": 1,
        "_id.month": 1,
      },
    },
  ]);

  res.json({
    success: true,
    analytics: monthlyRevenue,
  });
});