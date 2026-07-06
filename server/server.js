import dotenv from "dotenv";
dotenv.config();

import http from "http";
import app from "./app.js";
import connectDB from "./config/db.js";

// =======================================
// Handle Uncaught Exceptions
// =======================================

process.on("uncaughtException", (err) => {
  console.error("=================================");
  console.error("UNCAUGHT EXCEPTION");
  console.error(err.name);
  console.error(err.message);
  console.error("=================================");

  process.exit(1);
});

// =======================================
// Connect to MongoDB
// =======================================

await connectDB();

// =======================================
// Create HTTP Server
// =======================================

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log("=================================");
  console.log(`🚀 DriveEase Server Running`);
  console.log(`Environment : ${process.env.NODE_ENV}`);
  console.log(`Port        : ${PORT}`);
  console.log(`URL         : http://localhost:${PORT}`);
  console.log("=================================");
});

// =======================================
// Handle Unhandled Promise Rejections
// =======================================

process.on("unhandledRejection", (err) => {
  console.error("=================================");
  console.error("UNHANDLED PROMISE REJECTION");
  console.error(err.name);
  console.error(err.message);
  console.error("=================================");

  server.close(() => {
    process.exit(1);
  });
});

// =======================================
// Graceful Shutdown
// =======================================

process.on("SIGINT", () => {
  console.log("\nShutting down server...");

  server.close(() => {
    console.log("Server stopped.");
    process.exit(0);
  });
});