// server.js
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB Connection
connectDB();

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/blogs", require("./routes/blogRoutes"));
app.use("/uploads", express.static("uploads"));
// Server
const PORT = 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
