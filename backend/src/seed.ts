import { sequelize } from "./config/database";
import { User } from "./models/User";
import bcrypt from "bcryptjs";

async function seed() {
  await sequelize.sync({ force: true });
  const password = bcrypt.hashSync("123456", 10);

  await User.create({ email: "admin@gmail.com", password, role: "admin" });
  await User.create({ email: "user@gmail.com", password, role: "user" });

  console.log("Seed completed");
  process.exit();
}

seed();
