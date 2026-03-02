import connection from '../config/db';
import { Todo, CreateTodoDTO, UpdateTodoDTO } from '../types/todo';

// Récupérer tous les todos
export const getAllTodos = (callback: (err: any, todos?: Todo[]) => void) => {
  const query = 'SELECT * FROM todos ORDER BY created_at DESC';
  connection.query(query, (err, results) => {
    callback(err, results as Todo[]);
  });
};

// Récupérer un todo par ID
export const getTodoById = (id: number, callback: (err: any, todo?: Todo) => void) => {
  const query = 'SELECT * FROM todos WHERE id = ?';
  connection.query(query, [id], (err, results: any[]) => {
    callback(err, results?.[0]);
  });
};

// Créer un nouveau todo
export const createTodo = (data: CreateTodoDTO, callback: (err: any, id?: number) => void) => {
  const query = 'INSERT INTO todos (titre, description) VALUES (?, ?)';
  connection.query(query, [data.titre, data.description], (err, results: any) => {
    callback(err, results?.insertId);
  });
};

// Mettre à jour un todo
export const updateTodo = (id: number, data: UpdateTodoDTO, callback: (err: any) => void) => {
  const query = 'UPDATE todos SET titre = ?, description = ? WHERE id = ?';
  connection.query(query, [data.titre, data.description, id], (err) => {
    callback(err);
  });
};

// Supprimer un todo
export const deleteTodo = (id: number, callback: (err: any) => void) => {
  const query = 'DELETE FROM todos WHERE id = ?';
  connection.query(query, [id], (err) => {
    callback(err);
  });
};
