import { Router } from "express";

import {
  getTodos,
  getTodo,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../controllers/todo.controller";

import { validate } from "../middleware/validate.middleware";

import { todoSchema } from "../validators/todo.validator";

const router = Router();

router.get("/", getTodos);

router.get("/:id", getTodo);

router.post(
  "/",
  validate(todoSchema),
  createTodo
);

router.put(
  "/:id",
  validate(todoSchema),
  updateTodo
);

router.delete("/:id", deleteTodo);

export default router;