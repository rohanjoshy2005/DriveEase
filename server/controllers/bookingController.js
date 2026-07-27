import asyncHandler from "express-async-handler";
import Booking from "../models/Booking.js";
import Car from "../models/Car.js";

// =====================================================
// @desc    Create Booking
// @route   POST /api/bookings
// @access  Private
// =====================================================

export const createBooking = asyncHandler(async (req, res) => {
  const {
    carId,
    pickupLocation,
    dropoffLocation,
    pickupDate,
    returnDate,
    paymentMethod,
    driverRequired,
    specialRequest,
  } = req.body;

  const car = await Car.findById(carId);

  if (!car) {
    res.status(404);
    throw new Error("Car not found.");
  }

  if (!car.available) {
    res.status(400);
    throw new Error("Car is currently unavailable.");
  }

  const start = new Date(pickupDate);
  const end = new Date(returnDate);

  if (end <= start) {
    res.status(400);
    throw new Error("Return date must be after pickup date.");
  }

  const totalDays = Math.ceil(
    (end - start) / (1000 * 60 * 60 * 24)
  );

  const totalAmount = totalDays * car.pricePerDay;

  const booking = await Booking.create({
    user: req.user._id,
    car: car._id,

    pickupLocation,
    dropoffLocation,

    pickupDate: start,
    returnDate: end,

    totalDays,

    pricePerDay: car.pricePerDay,

    totalAmount,

    paymentMethod,

    driverRequired,

    specialRequest,
  });

  car.totalBookings += 1;

// Mark the car as unavailable immediately after booking
car.available = false;

await car.save();

  res.status(201).json({
    success: true,
    message: "Booking created successfully.",
    booking,
  });
});

// =====================================================
// @desc    Get User Bookings
// @route   GET /api/bookings/my
// @access  Private
// =====================================================

export const getUserBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({
    user: req.user._id,
  })
    .populate("car")
    .sort({
      createdAt: -1,
    });

  res.json({
    success: true,
    total: bookings.length,
    bookings,
  });
});

// =====================================================
// @desc    Get All Bookings
// @route   GET /api/bookings
// @access  Admin
// =====================================================

export const getAllBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find()
    .populate("user", "name email phone")
    .populate("car")
    .sort({
      createdAt: -1,
    });

  res.json({
    success: true,
    total: bookings.length,
    bookings,
  });
});

// =====================================================
// @desc    Cancel Booking
// @route   DELETE /api/bookings/:id
// @access  Private
// =====================================================

export const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error("Booking not found.");
  }

  if (booking.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Access denied.");
  }

  const car = await Car.findById(booking.car);

  if (car) {
    if (car.totalBookings > 0) {
      car.totalBookings -= 1;
    }

    // Make the car available again
    car.available = true;

    await car.save();
  }

  await Booking.findByIdAndDelete(req.params.id);

  res.json({
    success: true,
    message: "Booking cancelled successfully.",
  });
});

// =====================================================
// @desc    Update Booking Status
// @route   PUT /api/bookings/:id/status
// @access  Admin
// =====================================================

export const updateBookingStatus = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error("Booking not found.");
  }

  booking.bookingStatus =
    req.body.bookingStatus || booking.bookingStatus;

  booking.paymentStatus =
    req.body.paymentStatus || booking.paymentStatus;

  await booking.save();

  const car = await Car.findById(booking.car);

  if (car) {
    if (
      booking.bookingStatus === "Confirmed" ||
      booking.bookingStatus === "Ongoing"
    ) {
      car.available = false;
    }

    if (
      booking.bookingStatus === "Completed" ||
      booking.bookingStatus === "Cancelled"
    ) {
      car.available = true;
    }

    await car.save();
  }

  res.json({
    success: true,
    message: "Booking updated successfully.",
    booking,
  });
});