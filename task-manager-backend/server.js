require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// 👉 Create app FIRST
const app = express();

// 👉 Middleware
app.use(cors());
app.use(express.json());

// 👉 Routes (import after app created is OK)
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks");

// 👉 Connect DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log(err));

// 👉 Routes usage
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// 👉 Test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// 👉 Start server
app.listen(5000, () => {
  console.log("Server started on port 5000");
});