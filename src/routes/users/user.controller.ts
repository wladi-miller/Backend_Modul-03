import { Router } from "express";
import {
  getUserById,
  createUser,
  deleteUser,
  updateUser,
  patchUser,
} from "./user.service.js";
import commentRouter from "./comment/comment.controller.js";
import type { CreateUserDTO, PatchUserDTO, PutUserDTO } from "./user.type.js";

const userRouter = Router();

userRouter.get("/:id", (req, res) => {
  const userId = req.params.id;
  try {
    const user = getUserById(userId);
    res.status(200).json({ user: user });
  } catch (error) {
    res.status(404).send({ error: (error as Error).message });
  }
});

userRouter.use("/:id/comments", commentRouter);

userRouter.post("/", (req, res) => {
  const data = req.body as CreateUserDTO;
  try {
    const newUser = createUser(data);
    res.header("Location", `/api/user/${newUser.id}`);
    res.status(201).json({ user: newUser });
  } catch (error) {
    res.status(400).send({ error: (error as Error).message });
  }
});

userRouter.delete("/:id", (req, res) => {
  const userId = req.params.id;
  try {
    const deletedUser = deleteUser(userId);
    res.status(204).json();
  } catch (error) {
    res.status(404).send({ error: (error as Error).message });
  }
});

userRouter.put("/:id", (req, res) => {
  const userId = req.params.id;
  const data = req.body as PutUserDTO;
  try {
    const user = updateUser(userId, data);
    res.status(200).json({ user: user });
  } catch (error) {
    res.status(404).send({ error: (error as Error).message });
  }
});

userRouter.patch("/:id", (req, res) => {
  const userId = req.params.id;
  const data = req.body as PatchUserDTO;
  try {
    const user = patchUser(userId, data);
    res.status(200).json({ user: user });
  } catch (error) {
    res.status(404).send({ error: (error as Error).message });
  }
});

export default userRouter;
