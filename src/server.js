require("dotenv").config();
const app = require("./app");
const mongoose = require("mongoose");
const seedProducts = require("./services/seedProducts");

const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/rimowa-clone";

// Connect to MongoDB (optional - server runs even if connection fails)
mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log("MongoDB connected");
    await seedProducts();
  })
  .catch((err) => {
    console.warn("MongoDB unavailable (running in mock mode):", err.message);
  });

// Start server regardless of MongoDB status
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use.`);
    process.exit(1);
  }
});
