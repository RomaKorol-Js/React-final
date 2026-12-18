import { Router } from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import {
  getMe,
  loginUser,
  logout,
  registerUser,
} from "../controller/userController.js";

const router = Router();

router.post("/user/register", registerUser);
router.post("/user/login", loginUser);
router.post("/user/logout", logout);
router.get("/user/me", authMiddleware, getMe);

export default router;
