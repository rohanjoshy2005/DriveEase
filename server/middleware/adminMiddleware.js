import asyncHandler from "express-async-handler";

const adminOnly = asyncHandler(async (req, res, next) => {
  if (!req.user) {
    res.status(401);
    throw new Error("Authentication required.");
  }

  if (!req.user.isAdmin) {
    res.status(403);
    throw new Error("Admin access only.");
  }

  next();
});

export default adminOnly;