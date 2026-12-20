import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./router/userRouter.js";
import { initDb } from "./config/db.js";

const app = express();
const PORT = Number(process.env.PORT) || 3030;
const allowedOrigins = new Set(
  ["http://localhost:5173", "http://localhost:5174", process.env.CLIENT_URL]
    .filter(Boolean)
    .map((url) => url.replace(/\/+$/, "")),
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin.replace(/\/+$/, ""))) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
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
