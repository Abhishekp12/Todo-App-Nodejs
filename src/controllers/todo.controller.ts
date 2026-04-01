import * as service from "../services/todo.service"
import { Request, Response } from 'express';

export const create = async (req: Request, res: Response) => {
  const { title } = req.body;
  // Validate title exists
  if (!title || typeof title !== 'string') {
    res.status(400).json({ error: "Title is required and must be a string" });
    return;
  }

  const todo = await service.createTodo(title);
  res.json(todo);
};

export const getAll = async (_: Request, res: Response) => {
  const todos = await service.getTodo();
  res.json(todos);
};

export const update = async (req: Request, res: Response) => {
  const { id } = req.params;
  
  // Ensure id is a string, not an array
  if (Array.isArray(id)) {
    res.status(400).json({ error: "Invalid ID format" });
    return;
  }
  
  const todo = await service.updateTodo(id, req.body.completed);
    res.json({
    message: "Successfully updated",
    data: todo
  });
};

export const remove = async (req: Request, res: Response) => {
  const { id } = req.params;

  // Ensure id is a string, not an array
  if (Array.isArray(id)) {
    res.status(400).json({ error: "Invalid ID format" });
    return;
  }

  await service.deleteTodo(id);
  res.json({ message: "Deleted" });
};


export const search = async (req: Request, res: Response) => {
  const result = await service.searchTodos(req.query.q as string);
  res.json(result);
};

export function refresh(arg0: string, refresh: any) {
    throw new Error("Function not implemented.");
}
