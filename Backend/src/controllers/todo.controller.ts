import { Request, Response } from "express";

import {
  getAllTodos,
  getTodoById,
  createTodoService,
  updateTodoService,
  deleteTodoService,
} from "../services/todo.service";

export const getTodos = async (_req: Request, res: Response) => {
  const todos = await getAllTodos();
  res.json(todos);
};

export const getTodo = async (req: Request, res: Response) => {
  const todo = await getTodoById(Number(req.params.id));

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  res.json(todo);
};

export const createTodo = async (req: Request, res: Response) => {
  const todo = await createTodoService(req.body);

  res.status(201).json(todo);
};

export const updateTodo = async (req: Request, res: Response) => {
  const todo = await updateTodoService(
    Number(req.params.id),
    req.body
  );

  res.json(todo);
};

export const deleteTodo = async (req: Request, res: Response) => {
  await deleteTodoService(Number(req.params.id));

  res.json({
    message: "Todo deleted successfully",
  });
};