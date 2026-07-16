export interface Todo {
  dueDate: any;
  priority: string;
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  createdAt?: string;
  updatedAt?: string;
}