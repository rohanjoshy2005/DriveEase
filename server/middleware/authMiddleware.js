import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";
import User from "../models/User.js";

const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Authorization Header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // No Token
  if (!token) {
    res.status(401);
    throw new Error("Access denied. No token provided.");
  }

  try {
    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find User
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      res.status(401);
      throw new Error("User not found.");
    }

    req.user = user;

    next();
  } catch (error) {
    res.status(401);

    if (error.name === "TokenExpiredError") {
      throw new Error("Session expired. Please login again.");
    }

    if (error.name === "JsonWebTokenError") {
      throw new Error("Invalid authentication token.");
    }

    throw new Error("Authentication failed.");
  }
});

export default protect;