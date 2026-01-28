import { Router } from "express";
import { login } from "../controllers/auth.controller";
import { authorizeRole, authorizeRoles } from "../middleware/role.middleware";
import { authenticate } from "../middleware/auth.middleware";
import {
  createUser,
  getAllUsers,
  updateUserRole,
  deleteUser
} from "../controllers/auth.controller";
const router = Router();
router.post("/login", login);

router.post("/create-user", authenticate, authorizeRole("superadmin"), createUser);
router.get("/all-users", authenticate, authorizeRole("superadmin"), getAllUsers);
router.put("/update-user/:id", authenticate, authorizeRole("superadmin"), updateUserRole);
router.delete("/delete-user/:id", authenticate, authorizeRole("superadmin"), deleteUser);
export default router;
