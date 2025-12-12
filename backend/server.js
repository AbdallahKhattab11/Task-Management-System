// backend/server.js

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware"); // Import error handlers
const userRoutes = require("./routes/userRoutes"); // Import User Routes

dotenv.config();

connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Test route
app.get("/", (req, res) => {
  res.send("API is running successfully!");
});

// Main Routes
// All requests starting with /api/users will be handled by userRoutes
app.use("/api/users", userRoutes);

// Error Handling Middleware (MUST be placed after all routes)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
