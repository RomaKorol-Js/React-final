import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { jwt_Key } from "../secret.js";
import { pool } from "../config/db.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const normalizedEmail = String(email ?? "")
      .trim()
      .toLowerCase();
    const userRole = role || "player";

    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, role, created_at`,
      [name, normalizedEmail, hash, userRole],
    );

    return res.status(201).json(rows[0]);
  } catch (e) {
    if (e.code === "23505") {
      return res.status(409).json({ message: "User already exists" });
    }
    return res
      .status(400)
      .json({ message: `Fail to create User: ${e.message}` });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = String(email ?? "")
      .trim()
      .toLowerCase();

    const { rows } = await pool.query(
      `SELECT id, name, email, password_hash, role
       FROM users
       WHERE email = $1`,
      [normalizedEmail],
    );
    const user = rows[0];

    if (!user) {
      return res.status(404).json({ message: "Failed to find User" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      {
        name: user.name,
        userId: user.id,
        userEmail: user.email,
        role: user.role,
      },
      jwt_Key,
      {
        expiresIn: "3d",
      },
    );

    res.cookie("jwt", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 259200000,
    });

    return res.status(200).json(token);
  } catch (e) {
    return res
      .status(400)
      .json({ message: `Failed to login User: ${e.message}` });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("jwt", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });
    return res.status(200).json({ message: "Logged out" });
  } catch (e) {
    return res.status(400).json({ message: "Token is not cleared" });
  }
};

export const getMe = async (req, res) => {
  try {
    return res.status(200).json(req.user);
  } catch (e) {
    return res.status(400).json({ message: "Token is not returned" });
  }
};
