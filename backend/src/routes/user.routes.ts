import { Router } from "express";
import {
  login,
  createUser,
  getAllUsers,
  updateUserRole,
  deleteUser
} from "../controllers/auth.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authorizeRole, authorizeRoles } from "../middleware/role.middleware";

const router = Router();


router.post("/login", login);

router.post("/create-user", authenticate, authorizeRole("superadmin"), createUser);
router.get("/all-users", authenticate, authorizeRole("superadmin"), getAllUsers);
router.put("/update-user/:id", authenticate, authorizeRole("superadmin"), updateUserRole);
router.delete("/delete-user/:id", authenticate, authorizeRole("superadmin"), deleteUser);


router.get("/all-users", authenticate, authorizeRoles(["superadmin", "admin"]), getAllUsers);
export default router;
