export type TaskStatus = 'To Do' | 'Doing' | 'Done';

export interface Task {
  id: number;
  title: string;
  description: string;
  createdAt: Date;
  assignUser: string;
  status: TaskStatus;
}

export type CreateTaskDto = Omit<Task, 'id' | 'createdAt'>;
export type UpdateTaskDto = Partial<CreateTaskDto>;