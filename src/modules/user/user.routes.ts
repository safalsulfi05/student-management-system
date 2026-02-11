import { Router } from "express";
import { registerStudent, login } from "./user.controller";
import { authMiddleware, adminOnly } from "../../middleware/auth.middleware";

const router = Router();

router.post("/login", login);
router.post("/register", authMiddleware, adminOnly, registerStudent);

export default router;
