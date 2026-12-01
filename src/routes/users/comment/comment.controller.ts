import { Router, type Request } from "express";
import { getCommentsByUserId } from "../user.service.js";

const commentRouter = Router({ mergeParams: true });

commentRouter.get("/", (req: Request<{ id: string }>, res) => {
  const userId = req.params.id;

  const comments = getCommentsByUserId(userId);
  res.status(200).json({ comments: comments });
});

export default commentRouter;
