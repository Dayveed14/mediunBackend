const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const express = require("express");
const path = require("path");
const cors = require("cors");

const { connectDB } = require("./config/db");

// Import refactored route files
const userRoutes = require("./routes/User.route");
const postRoutes = require("./routes/Post.route");
const commentRoutes = require("./routes/Comment.route");

// Import shared error handler
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);

// Centralized error handler — must come after all routes
app.use(errorHandler);

// Connect to the database before starting the server
async function startServer() {
try {
await connectDB();


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


} catch (error) {
console.error("Failed to start server:", error.message);
process.exit(1);
}
}

startServer();
