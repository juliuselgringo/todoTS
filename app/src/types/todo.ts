export interface Todo {
  id: number;
  titre: string;
  description: string;
  created_at?: Date;
  updated_at?: Date;
}

export type CreateTodoDTO = Omit<Todo, 'id' | 'created_at' | 'updated_at'>;
export type UpdateTodoDTO = Partial<CreateTodoDTO>;
