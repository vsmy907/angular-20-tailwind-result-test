import { Injectable, signal } from '@angular/core';
import {
  Task,
  TaskStatus,
  CreateTaskDto,
  UpdateTaskDto,
} from '../models/task.model';

const SEED_TASKS: Task[] = [
  {
    id: 1,
    title: 'Design database schema',
    description: 'Create ERD and define all tables for the new module',
    createdAt: new Date('2025-03-01'),
    assignUser: 'Alice Johnson',
    status: 'Done',
  },
  {
    id: 2,
    title: 'Implement REST API endpoints',
    description: 'Build CRUD endpoints for tasks using NestJS',
    createdAt: new Date('2025-03-05'),
    assignUser: 'Bob Smith',
    status: 'Doing',
  },
  {
    id: 3,
    title: 'Write unit tests',
    description: 'Cover all service methods with Jest unit tests',
    createdAt: new Date('2025-03-10'),
    assignUser: 'Carol White',
    status: 'To Do',
  },
];

@Injectable({ providedIn: 'root' })
export class TaskFakeService {
  private readonly _tasks = signal<Task[]>(SEED_TASKS);
  private _nextId = SEED_TASKS.length + 1;

  // READ (reactive)
  readonly tasks = this._tasks.asReadonly();

  // Available statuses for select options
  readonly statuses: TaskStatus[] = ['To Do', 'Doing', 'Done'];

  // CREATE
  createTask(data: CreateTaskDto): Task {
    const newTask: Task = {
      ...data,
      id: this._nextId++,
      createdAt: new Date(),
    };
    this._tasks.update((list) => [...list, newTask]);
    return newTask;
  }

  // READ by id
  getTaskById(id: number): Task | undefined {
    return this._tasks().find((t) => t.id === id);
  }

  // UPDATE
  updateTask(id: number, data: UpdateTaskDto): void {
    this._tasks.update((list) =>
      list.map((t) => (t.id === id ? { ...t, ...data } : t))
    );
  }

  // DELETE
  deleteTask(id: number): void {
    this._tasks.update((list) => list.filter((t) => t.id !== id));
  }
}
