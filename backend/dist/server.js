"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const database_1 = require("./config/database");
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const User_1 = require("./models/User");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/api/auth", auth_routes_1.default);
const PORT = 5000;
database_1.sequelize.sync({ force: false }).then(async () => {
    // Seed SuperAdmin if not exists
    const superAdmin = await User_1.User.findOne({ where: { role: "superadmin" } });
    if (!superAdmin) {
        const hashedPassword = await bcryptjs_1.default.hash("superadmin123", 10);
        await User_1.User.create({
            email: "superadmin@gmail.com",
            password: hashedPassword,
            role: "superadmin",
        });
        console.log("SuperAdmin created: superadmin@gmail.com / superadmin123");
    }
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
});
//# sourceMappingURL=server.js.map