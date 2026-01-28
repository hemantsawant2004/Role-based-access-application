import express from "express";
import cors from "cors";
import { sequelize } from "./config/database";
import authRoutes from "./routes/auth.routes";
import { User } from "./models/User";
import bcrypt from "bcryptjs";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

const PORT = 5000;

sequelize.sync({ force: false }).then(async () => {

  const superAdmin = await User.findOne({ where: { role: "superadmin" } });
  if (!superAdmin) {
    const hashedPassword = await bcrypt.hash("superadmin123", 10);
    await User.create({
      email: "superadmin@gmail.com",
      password: hashedPassword,
      role: "superadmin",
    });
    console.log("SuperAdmin created: superadmin@gmail.com / superadmin123");
  }

  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
});
