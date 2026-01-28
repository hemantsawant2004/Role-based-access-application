"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUserRole = exports.getAllUsers = exports.createUser = exports.login = void 0;
const User_1 = require("../models/User");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const login = async (req, res) => {
    try {
        console.log("Login request body:", req.body);
        const { email, password } = req.body;
        // Check if email/password are provided
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }
        // Find user by email
        const user = await User_1.User.findOne({ where: { email } });
        if (!user) {
            console.log("User not found:", email);
            return res.status(401).json({ message: "User not found" });
        }
        // Convert Sequelize instance to plain object
        const userObj = user.toJSON();
        console.log("User found:", userObj);
        console.log("Password hash:", userObj.password);
        // Compare passwords
        const match = await bcryptjs_1.default.compare(password, userObj.password);
        console.log("Password match:", match);
        if (!match) {
            return res.status(401).json({ message: "Wrong password" });
        }
        // Generate JWT token
        const token = jsonwebtoken_1.default.sign({ id: userObj.id, role: userObj.role }, "SECRET_KEY", { expiresIn: "1d" });
        console.log("Login success:", email);
        // Return token and role
        return res.json({ token, role: userObj.role });
    }
    catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};
exports.login = login;
// Create User (SuperAdmin only)
const createUser = async (req, res) => {
    const { email, password, role } = req.body;
    if (!["admin", "user"].includes(role)) {
        return res.status(400).json({ message: "Invalid role" });
    }
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    try {
        const user = await User_1.User.create({ email, password: hashedPassword, role });
        res.json({ message: "User created", user: { id: user.id, email, role } });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.createUser = createUser;
// Get All Users (SuperAdmin only)
const getAllUsers = async (_req, res) => {
    try {
        const users = await User_1.User.findAll({ attributes: ["id", "email", "role"] });
        res.json(users);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getAllUsers = getAllUsers;
// Update User Role (SuperAdmin only)
const updateUserRole = async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;
    if (!["admin", "user"].includes(role)) {
        return res.status(400).json({ message: "Invalid role" });
    }
    try {
        const user = await User_1.User.findByPk(id);
        if (!user)
            return res.status(404).json({ message: "User not found" });
        user.role = role;
        await user.save();
        res.json({ message: "Role updated", user: { id: user.id, email: user.email, role: user.role } });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.updateUserRole = updateUserRole;
// Delete User (SuperAdmin only)
const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User_1.User.findByPk(id);
        if (!user)
            return res.status(404).json({ message: "User not found" });
        await user.destroy();
        res.json({ message: "User deleted" });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=auth.controller.js.map