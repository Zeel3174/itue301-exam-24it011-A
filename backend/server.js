
require("dotenv").config();
require("./listeners/notificationListener");
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const requestLogger = require("./middleware/requestLogger");
const errorHandler = require("./middleware/errorHandler");

const authRoutes = require("./routes/authRoutes");
const parcelRoutes = require("./routes/parcelRoutes");
const hubRoutes = require("./routes/hubRoutes");

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Test route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "SwiftParcel API is running"
  });
});

// API routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/parcels", parcelRoutes);
app.use("/api/v1/hubs", hubRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Global error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`SwiftParcel server running on port ${PORT}`);
  });
});
