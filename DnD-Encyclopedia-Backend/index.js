import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./router/userRouter.js";
import { initDb } from "./config/db.js";

const app = express();
const PORT = Number(process.env.PORT) || 3030;
const normalizeOrigin = (value) => value?.trim().replace(/\/+$/, "");

const allowedOrigins = new Set(
  [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://dnd-encyclopedia.vercel.app",
    process.env.CLIENT_URL,
  ]
    .map(normalizeOrigin)
    .filter(Boolean),
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.has(normalizeOrigin(origin))) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use("/api", userRouter);

async function start() {
  try {
    await initDb();

    const server = app.listen(PORT, () => {
      console.log(`Server is active on http://localhost:${PORT}`);
    });

    server.on("error", (err) => {
      console.error("Server error:", err.message);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
