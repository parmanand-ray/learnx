import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/connectDB.js"; // adjust path if needed
import authRouter from "./route/authRoute.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Connect Database

// Middlewares
app.use(cors());
app.use(express.json()); // <-- you forgot this, critical for APIs

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/auth", authRouter);

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
};

startServer();
