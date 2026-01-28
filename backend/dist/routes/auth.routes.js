"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const role_middleware_1 = require("../middleware/role.middleware");
const auth_middleware_1 = require("../middleware/auth.middleware");
const auth_controller_2 = require("../controllers/auth.controller");
const router = (0, express_1.Router)();
router.post("/login", auth_controller_1.login);
router.post("/create-user", auth_middleware_1.authenticate, (0, role_middleware_1.authorizeRole)("superadmin"), auth_controller_2.createUser);
router.get("/all-users", auth_middleware_1.authenticate, (0, role_middleware_1.authorizeRole)("superadmin"), auth_controller_2.getAllUsers);
router.put("/update-user/:id", auth_middleware_1.authenticate, (0, role_middleware_1.authorizeRole)("superadmin"), auth_controller_2.updateUserRole);
router.delete("/delete-user/:id", auth_middleware_1.authenticate, (0, role_middleware_1.authorizeRole)("superadmin"), auth_controller_2.deleteUser);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map