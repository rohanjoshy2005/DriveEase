import asyncHandler from "express-async-handler";
import User from "../models/User.js";

// ===========================================
// @desc    Get All Users
// @route   GET /api/users
// @access  Admin
// ===========================================

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({})
    .select("-password")
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    total: users.length,
    users,
  });
});

// ===========================================
// @desc    Delete User
// @route   DELETE /api/users/:id
// @access  Admin
// ===========================================

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found.");
  }

  if (user.isAdmin) {
    res.status(400);
    throw new Error("Admin account cannot be deleted.");
  }

  await User.findByIdAndDelete(req.params.id);

  res.json({
    success: true,
    message: "User deleted successfully.",
  });
});

// ===========================================
// @desc    Block / Unblock User
// @route   PUT /api/users/:id/status
// @access  Admin
// ===========================================

export const updateUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found.");
  }

  if (user.isAdmin) {
    res.status(400);
    throw new Error("Admin account cannot be modified.");
  }

  user.isBlocked = req.body.isBlocked;

  await user.save();

  res.json({
    success: true,
    message: "User updated successfully.",
    user,
  });
});