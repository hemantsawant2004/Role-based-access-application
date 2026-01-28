"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("./config/database");
const User_1 = require("./models/User");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
async function seed() {
    await database_1.sequelize.sync({ force: true });
    const password = bcryptjs_1.default.hashSync("123456", 10);
    await User_1.User.create({ email: "admin@gmail.com", password, role: "admin" });
    await User_1.User.create({ email: "user@gmail.com", password, role: "user" });
    console.log("Seed completed");
    process.exit();
}
seed();
//# sourceMappingURL=seed.js.map