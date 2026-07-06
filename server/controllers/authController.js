import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// ===========================================
// Register User
// POST /api/auth/register
// Public
// ===========================================

export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;

  if (!name || !email || !phone || !password) {
    res.status(400);
    throw new Error("Please fill all required fields.");
  }

  const existingUser = await User.findOne({
    email: email.toLowerCase(),
  });

  if (existingUser) {
    res.status(400);
    throw new Error("Email already registered.");
  }

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    phone,
    password,
  });

  const token = generateToken(user._id);

  res.status(201).json({
    success: true,
    message: "Registration successful.",
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      drivingLicenseNumber: user.drivingLicenseNumber,
      isAdmin: user.isAdmin,
      profileImage: user.profileImage,
      isLicenseVerified: user.isLicenseVerified,
    },
  });
});

// ===========================================
// Login User
// POST /api/auth/login
// Public
// ===========================================

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required.");
  }

  const user = await User.findOne({
    email: email.toLowerCase(),
  }).select("+password");

  if (!user) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  if (user.isBlocked) {
    res.status(403);
    throw new Error("Your account has been blocked.");
  }

  const matched = await user.matchPassword(password);

  if (!matched) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  user.lastLogin = new Date();
  await user.save();

  const token = generateToken(user._id);

  res.json({
    success: true,
    message: "Login successful.",
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      drivingLicenseNumber: user.drivingLicenseNumber,
      isAdmin: user.isAdmin,
      profileImage: user.profileImage,
      isLicenseVerified: user.isLicenseVerified,
    },
  });
});

// ===========================================
// Admin Login
// POST /api/auth/admin/login
// Public
// ===========================================

export const adminLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await User.findOne({
    email: email.toLowerCase(),
  }).select("+password");

  if (!admin) {
    res.status(401);
    throw new Error("Invalid credentials.");
  }

  if (!admin.isAdmin) {
    res.status(403);
    throw new Error("Access denied.");
  }

  const matched = await admin.matchPassword(password);

  if (!matched) {
    res.status(401);
    throw new Error("Invalid credentials.");
  }

  admin.lastLogin = new Date();
  await admin.save();

  const token = generateToken(admin._id);

  res.json({
    success: true,
    message: "Admin login successful.",
    token,
    user: {
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      phone: admin.phone,
      address: admin.address,
      drivingLicenseNumber: admin.drivingLicenseNumber,
      isAdmin: true,
      profileImage: admin.profileImage,
      isLicenseVerified: admin.isLicenseVerified,
    },
  });
});

// ===========================================
// Get Logged-in User
// GET /api/auth/me
// Private
// ===========================================

export const getCurrentUser = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

// ===========================================
// Update Profile
// PUT /api/auth/profile
// Private
// ===========================================

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error("User not found.");
  }

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;
  user.phone = req.body.phone || user.phone;
  user.address = req.body.address || user.address;
  user.city = req.body.city || user.city;
  user.state = req.body.state || user.state;
  user.country = req.body.country || user.country;
  user.zipCode = req.body.zipCode || user.zipCode;
  user.drivingLicenseNumber =
    req.body.drivingLicenseNumber ||
    user.drivingLicenseNumber;

  await user.save();

  res.json({
    success: true,
    message: "Profile updated successfully.",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      city: user.city,
      state: user.state,
      country: user.country,
      zipCode: user.zipCode,
      drivingLicenseNumber: user.drivingLicenseNumber,
      isAdmin: user.isAdmin,
      profileImage: user.profileImage,
      isLicenseVerified: user.isLicenseVerified,
    },
  });
});