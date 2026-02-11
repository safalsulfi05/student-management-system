import { Router } from "express";
import { assignTask, getStudentTasks, markCompleted } from "./task.controller";
import { authMiddleware, adminOnly } from "../../middleware/auth.middleware";

const router = Router();

router.post("/assign", authMiddleware, adminOnly, assignTask);
router.get("/my-tasks", authMiddleware, getStudentTasks);
router.patch("/complete/:id", authMiddleware, markCompleted);

export default router;
