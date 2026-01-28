"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
const sequelize_1 = require("sequelize");
exports.sequelize = new sequelize_1.Sequelize("role_auth_db", "root", "root123", {
    host: "localhost",
    dialect: "mysql",
});
exports.sequelize.authenticate()
    .then(() => console.log("DB connected"))
    .catch(err => console.error("DB connection error:", err));
//# sourceMappingURL=database.js.map