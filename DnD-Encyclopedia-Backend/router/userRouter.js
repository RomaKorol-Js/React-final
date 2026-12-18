import { Router } from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import {
  getMe,
  loginUser,
  registerUser,
} from "../controller/userController.js";

const router = Router();

router.post("/user/register", registerUser);
router.post("/user/login", loginUser);
router.get("/user/me", authMiddleware, getMe);

export default router;
