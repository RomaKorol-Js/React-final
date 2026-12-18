import jwt from "jsonwebtoken";
import { jwt_Key } from "../secret.js";

export default function authMiddleware(req, res, next) {
  const token = req.cookies?.jwt;
  if (!token) {
    return res.status(401).json({ message: "Token is missing" });
  }

  try {
    req.user = jwt.verify(token, jwt_Key);
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}
