import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("role_auth_db", "root", "root123", {
  host: "localhost",
  dialect: "mysql",
});
sequelize.authenticate()
  .then(() => console.log("DB connected"))
  .catch(err => console.error("DB connection error:", err));
