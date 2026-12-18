import "./config/db.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./router/userRouter.js";
import { initDb } from "./config/db.js";

const app = express();
const PORT = 3030;

await initDb();
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use("/api", userRouter);

const server = app.listen(PORT, () => {
  console.log(`Server is active on http://localhost:${PORT}`);
});

server.on("error", (err) => {
  console.error("Server error:", err.message);
});
