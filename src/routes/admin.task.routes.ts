import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { requireAdmin } from "../middlewares/admin.middleware";
import { resolve } from "node:dns";
import { getAdminTasks } from "../services/admin.task.service";

export const adminTaskRouter = Router();

adminTaskRouter.use(authenticate, requireAdmin);

adminTaskRouter.get("/", async (req, resolve, next) => {
  try {
    const data = await getAdminTasks(req.query);

    resolve.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
});
