import asyncHandler from "express-async-handler";
import Car from "../models/Car.js";

// ======================================================
// @desc    Get All Cars
// @route   GET /api/cars
// @access  Public
// ======================================================

export const getCars = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 9;

  const keyword = req.query.search
    ? {
        $or: [
          {
            name: {
              $regex: req.query.search,
              $options: "i",
            },
          },
          {
            brand: {
              $regex: req.query.search,
              $options: "i",
            },
          },
          {
            model: {
              $regex: req.query.search,
              $options: "i",
            },
          },
        ],
      }
    : {};

  const category = req.query.category
    ? {
        category: req.query.category,
      }
    : {};

  const transmission = req.query.transmission
    ? {
        transmission: req.query.transmission,
      }
    : {};

  const fuelType = req.query.fuelType
    ? {
        fuelType: req.query.fuelType,
      }
    : {};

  const available =
    req.query.available === "true"
      ? { available: true }
      : {};

  let sort = {};

  switch (req.query.sort) {
    case "priceLow":
      sort = { pricePerDay: 1 };
      break;

    case "priceHigh":
      sort = { pricePerDay: -1 };
      break;

    case "rating":
      sort = { rating: -1 };
      break;

    case "latest":
      sort = { createdAt: -1 };
      break;

    default:
      sort = { createdAt: -1 };
  }

  const query = {
    ...keyword,
    ...category,
    ...transmission,
    ...fuelType,
    ...available,
  };

  const totalCars = await Car.countDocuments(query);

  const cars = await Car.find(query)
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    success: true,
    totalCars,
    currentPage: page,
    totalPages: Math.ceil(totalCars / limit),
    cars,
  });
});

// ======================================================
// @desc    Get Single Car
// @route   GET /api/cars/:id
// @access  Public
// ======================================================

export const getCarById = asyncHandler(async (req, res) => {
  const car = await Car.findById(req.params.id).populate(
    "reviews"
  );

  if (!car) {
    res.status(404);
    throw new Error("Car not found.");
  }

  res.json({
    success: true,
    car,
  });
});

// ======================================================
// @desc    Get Featured Cars
// @route   GET /api/cars/featured
// @access  Public
// ======================================================

export const getFeaturedCars = asyncHandler(async (req, res) => {
  const cars = await Car.find({
    featured: true,
    available: true,
  }).limit(8);

  res.json({
    success: true,
    cars,
  });
});
// ======================================================
// @desc    Add New Car
// @route   POST /api/cars
// @access  Private/Admin
// ======================================================

export const addCar = asyncHandler(async (req, res) => {
  const {
    name,
    brand,
    model,
    category,
    description,
    pricePerDay,
    transmission,
    fuelType,
    seats,
    mileage,
    engine,
    color,
    registrationNumber,
    location,
    featured,
    available,
  } = req.body;

  if (
    !name ||
    !brand ||
    !model ||
    !category ||
    !description ||
    !pricePerDay ||
    !transmission ||
    !fuelType ||
    !seats ||
    !registrationNumber
  ) {
    res.status(400);
    throw new Error("Please fill all required fields.");
  }

  const existingCar = await Car.findOne({
    registrationNumber: registrationNumber.toUpperCase(),
  });

  if (existingCar) {
    res.status(400);
    throw new Error("Registration number already exists.");
  }

  let images = [];

  if (req.files && req.files.length > 0) {
    images = req.files.map(
      (file) => `/uploads/cars/${file.filename}`
    );
  }

  const car = await Car.create({
    name,
    brand,
    model,
    category,
    description,
    pricePerDay,
    transmission,
    fuelType,
    seats,
    mileage,
    engine,
    color,
    registrationNumber: registrationNumber.toUpperCase(),
    location,
    featured,
    available,
    images,
  });

  res.status(201).json({
    success: true,
    message: "Car added successfully.",
    car,
  });
});

// ======================================================
// @desc    Update Car
// @route   PUT /api/cars/:id
// @access  Private/Admin
// ======================================================

export const updateCar = asyncHandler(async (req, res) => {
  const car = await Car.findById(req.params.id);

  if (!car) {
    res.status(404);
    throw new Error("Car not found.");
  }

  if (req.files && req.files.length > 0) {
    car.images = req.files.map(
      (file) => `/uploads/cars/${file.filename}`
    );
  }

  car.name = req.body.name ?? car.name;
  car.brand = req.body.brand ?? car.brand;
  car.model = req.body.model ?? car.model;
  car.category = req.body.category ?? car.category;
  car.description = req.body.description ?? car.description;
  car.pricePerDay = req.body.pricePerDay ?? car.pricePerDay;
  car.transmission =
    req.body.transmission ?? car.transmission;
  car.fuelType = req.body.fuelType ?? car.fuelType;
  car.seats = req.body.seats ?? car.seats;
  car.mileage = req.body.mileage ?? car.mileage;
  car.engine = req.body.engine ?? car.engine;
  car.color = req.body.color ?? car.color;
  car.location = req.body.location ?? car.location;

  if (req.body.available !== undefined) {
    car.available = req.body.available;
  }

  if (req.body.featured !== undefined) {
    car.featured = req.body.featured;
  }

  const updatedCar = await car.save();

  res.json({
    success: true,
    message: "Car updated successfully.",
    car: updatedCar,
  });
});

// ======================================================
// @desc    Delete Car
// @route   DELETE /api/cars/:id
// @access  Private/Admin
// ======================================================

export const deleteCar = asyncHandler(async (req, res) => {
  const car = await Car.findById(req.params.id);

  if (!car) {
    res.status(404);
    throw new Error("Car not found.");
  }

  await car.deleteOne();

  res.json({
    success: true,
    message: "Car deleted successfully.",
  });
});