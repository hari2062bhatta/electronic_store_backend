
import express from "express";
import dotenv from "dotenv";
import connection from "./config/database.js";
import userRouter from "./routes/user.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import productRouter from "./routes/product.routes.js";
import cartRouter from "./routes/cart.routes.js";


dotenv.config();

const port = process.env.PORT || 5000;
const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));

// Log every incoming request
app.use((req, res, next) => {
  console.log("REQUEST RECEIVED:", req.method, req.originalUrl);
  next();
});

// Root test
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server started successfully",
  });
});

// Direct diagnostic route
app.get("/server-check", (req, res) => {
  res.send("CURRENT SERVER IS WORKING");
});

// Routers
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);


// 404 handler
app.use((req, res) => {
  console.log("ROUTE NOT FOUND:", req.originalUrl);

  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

const startServer = async () => {
  try {
    await connection();

    app.listen(port, () => {
      console.log(`Server has started at ${port}`);
    });
  } catch (err) {
    console.log("Database connection error:", err);
  }
};

startServer();
