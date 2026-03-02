import { Router } from 'express';
import * as todoController from '../controllers/todoController';

const router = Router();

// Routes CRUD pour les todos
router.get('/todos', todoController.getAllTodos);
router.get('/todos/:id', todoController.getTodoById);
router.post('/todos', todoController.createTodo);
router.put('/todos/:id', todoController.updateTodo);
router.delete('/todos/:id', todoController.deleteTodo);

export default router;
