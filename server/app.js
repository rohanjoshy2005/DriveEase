import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/authRoutes.js";
import carRoutes from "./routes/carRoutes.js";
console.log("✅ carRoutes imported");
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import licenseRoutes from "./routes/licenseRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.disable("etag");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// =======================================
// Middlewares
// =======================================

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);

app.use(morgan("dev"));

app.use(express.json({ limit: "20mb" }));

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

// =======================================
// Static Uploads
// =======================================

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// =======================================
// Health Check
// =======================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DriveEase Backend API Running",
  });
});

// =======================================
// API Routes
// (We'll uncomment these as we build them)
// =======================================

app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/users", userRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/licenses", licenseRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/reviews", reviewRoutes);

// =======================================
// Error Handling Middleware
// =======================================

app.use(notFound);

app.use(errorHandler);

export default app;