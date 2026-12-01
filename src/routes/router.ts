import { Router } from "express";
import userRouter from "./users/user.controller.js";
import commentRouter from "./users/comment/comment.controller.js";

const router = Router();

router.use("/user", userRouter);

export default router;
