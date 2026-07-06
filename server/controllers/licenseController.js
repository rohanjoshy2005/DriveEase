import asyncHandler from "express-async-handler";
import License from "../models/License.js";
import User from "../models/User.js";

// ======================================================
// @desc    Upload Driving License
// @route   POST /api/licenses
// @access  Private
// ======================================================

export const uploadLicense = asyncHandler(async (req, res) => {
  const { licenseNumber } = req.body;

  if (!licenseNumber) {
    res.status(400);
    throw new Error("License number is required.");
  }

  if (!req.files || !req.files.frontImage || !req.files.backImage) {
    res.status(400);
    throw new Error("Both license images are required.");
  }

  const existing = await License.findOne({
    user: req.user._id,
  });

  if (existing) {
    res.status(400);
    throw new Error("License already submitted.");
  }

  const frontImage =
    "/uploads/licenses/" + req.files.frontImage[0].filename;

  const backImage =
    "/uploads/licenses/" + req.files.backImage[0].filename;

  const license = await License.create({
    user: req.user._id,
    licenseNumber,
    frontImage,
    backImage,
  });

  res.status(201).json({
    success: true,
    message: "License uploaded successfully.",
    license,
  });
});

// ======================================================
// @desc    Get Logged-in User License
// @route   GET /api/licenses/me
// @access  Private
// ======================================================

export const getMyLicense = asyncHandler(async (req, res) => {
  const license = await License.findOne({
    user: req.user._id,
  });

  if (!license) {
    res.status(404);
    throw new Error("License not found.");
  }

  res.json({
    success: true,
    license,
  });
});

// ======================================================
// @desc    Get All Licenses
// @route   GET /api/licenses
// @access  Admin
// ======================================================

export const getAllLicenses = asyncHandler(async (req, res) => {
  const licenses = await License.find()
    .populate("user", "name email phone")
    .sort({
      createdAt: -1,
    });

  res.json({
    success: true,
    total: licenses.length,
    licenses,
  });
});

// ======================================================
// @desc    Verify License
// @route   PUT /api/licenses/:id
// @access  Admin
// ======================================================

export const verifyLicense = asyncHandler(async (req, res) => {
  const { status, rejectionReason } = req.body;

  const license = await License.findById(req.params.id);

  if (!license) {
    res.status(404);
    throw new Error("License not found.");
  }

  license.status = status;
  license.rejectionReason = rejectionReason || "";
  license.verifiedAt = new Date();
  license.verifiedBy = req.user._id;

  await license.save();

  await User.findByIdAndUpdate(
    license.user,
    {
      isLicenseVerified: status === "Approved",
    }
  );

  res.json({
    success: true,
    message: "License updated successfully.",
    license,
  });
});