import { Request, Response } from 'express';
import * as todoModel from '../models/todoModel';
import { CreateTodoDTO, UpdateTodoDTO } from '../types/todo';

export const getAllTodos = (req: Request, res: Response) => {
  todoModel.getAllTodos((err, todos) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur lors de la récupération des todos' });
    }
    res.json(todos);
  });
};

export const getTodoById = (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  todoModel.getTodoById(id, (err, todo) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur lors de la récupération du todo' });
    }
    if (!todo) {
      return res.status(404).json({ error: 'Todo non trouvé' });
    }
    res.json(todo);
  });
};

export const createTodo = (req: Request, res: Response) => {
  const { titre, description }: CreateTodoDTO = req.body;
  if (!titre) {
    return res.status(400).json({ error: 'Le titre est requis' });
  }
  todoModel.createTodo({ titre, description }, (err, id) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur lors de la création du todo' });
    }
    res.status(201).json({ id, titre, description });
  });
};

export const updateTodo = (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const { titre, description }: UpdateTodoDTO = req.body;
  todoModel.updateTodo(id, { titre, description }, (err) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur lors de la mise à jour du todo' });
    }
    res.json({ message: 'Todo mis à jour', id });
  });
};

export const deleteTodo = (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  todoModel.deleteTodo(id, (err) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur lors de la suppression du todo' });
    }
    res.json({ message: 'Todo supprimé', id });
  });
};
