import express from "express";

import {
  uploadLicense,
  getMyLicense,
  getAllLicenses,
  verifyLicense,
} from "../controllers/licenseController.js";

import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Upload License
router.post(
  "/",
  protect,
  upload.fields([
    {
      name: "frontImage",
      maxCount: 1,
    },
    {
      name: "backImage",
      maxCount: 1,
    },
  ]),
  uploadLicense
);

// Get My License
router.get("/me", protect, getMyLicense);

// Get All Licenses
router.get("/", protect, adminOnly, getAllLicenses);

// Verify License
router.put(
  "/:id",
  protect,
  adminOnly,
  verifyLicense
);

export default router;