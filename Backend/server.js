
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const { connectDB } = require("./src/Config/db");

const movieRoutes = require("./src/Routes/movieRoutes");
const authRoutes = require("./src/Routes/authRoutes");
const watchlistRoutes = require("./src/Routes/watchlistRoutes");
const dashboardRoutes = require("./src/Routes/dashboardRoutes");
const adminUserRoutes = require("./src/Routes/adminUserRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Cineflow Backend is running!",
  });
});

// API Routes
app.use("/api/movies", movieRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/watchlist", watchlistRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/admin/users", adminUserRoutes);
// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// Start server only after database connection
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(
        `Cineflow Backend running on port ${PORT}`
      );
    });
  } catch (error) {
    console.error("Failed to start Cineflow:", error.message);
    process.exit(1);
  }
};

startServer();
