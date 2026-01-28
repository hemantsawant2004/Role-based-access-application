"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const role_middleware_1 = require("../middleware/role.middleware");
const router = (0, express_1.Router)();
router.post("/create", auth_middleware_1.authMiddleware, (0, role_middleware_1.roleMiddleware)(["SUPER_ADMIN"]), user_controller_1.createUser);
exports.default = router;
//# sourceMappingURL=user.routes.js.map