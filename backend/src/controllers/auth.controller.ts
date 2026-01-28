import { Request, Response } from "express";
import { User } from "../models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const login = async (req: Request, res: Response) => {
  try {
    console.log("Login request body:", req.body);
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    const user = await User.findOne({ where: { email } });
    if (!user) {
      console.log("User not found:", email);
      return res.status(401).json({ message: "User not found" });
    }
    const userObj = user.toJSON();
    console.log("User found:", userObj);
    console.log("Password hash:", userObj.password);
    const match = await bcrypt.compare(password, userObj.password);
    console.log("Password match:", match);
    if (!match) {
      return res.status(401).json({ message: "Wrong password" });
    }
    const token = jwt.sign(
      { id: userObj.id, role: userObj.role },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );
    console.log("Login success:", email);
    return res.json({ token, role: userObj.role });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


// Create User (SuperAdmin only)
export const createUser = async (req: any, res: Response) => {
  const { email, password, role } = req.body;

  if (!["admin", "user"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    const user = await User.create({ email, password: hashedPassword, role });
    res.json({ message: "User created", user: { id: user.id, email, role } });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Get All Users (SuperAdmin only)
export const getAllUsers = async (_req: any, res: Response) => {
  try {
    const users = await User.findAll({ attributes: ["id", "email", "role"] });
    res.json(users);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Update User Role (SuperAdmin only)
export const updateUserRole = async (req: any, res: Response) => {
  const { id } = req.params;
  const { role } = req.body;
  if (!["admin", "user"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }
  try {
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    user.role = role;
    await user.save();
    res.json({ message: "Role updated", user: { id: user.id, email: user.email, role: user.role } });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Delete User (SuperAdmin only)
export const deleteUser = async (req: any, res: Response) => {
  const { id } = req.params;
  try {
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.destroy();
    res.json({ message: "User deleted" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
