const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

// Connect to MongoDB
const connectDB = require("./config/db");

// Import Routes
const grievanceRoutes = require("./routes/grievanceRoutes");

// Connect Database
connectDB();

// Initialize Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Default Route
app.get("/", (req, res) => {
    res.send("Constituency Grievance API is Running...");
});

// API Routes
app.use("/api/grievances", grievanceRoutes);

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});