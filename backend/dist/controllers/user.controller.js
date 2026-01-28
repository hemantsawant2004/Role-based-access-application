"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const User_1 = require("../models/User");
const createUser = async (req, res) => {
    const { email, password, role } = req.body;
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    await User_1.User.create({
        email,
        password: hashedPassword,
        role,
    });
    res.json({ msg: "User created successfully" });
};
exports.createUser = createUser;
//# sourceMappingURL=user.controller.js.map