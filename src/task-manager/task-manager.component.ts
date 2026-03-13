import { Component, inject, signal } from '@angular/core';
import { TaskFormComponent } from '../task-form/task-form.component';
import { TaskListComponent } from '../task-list/task-list-component';
import { TaskFakeService } from '../services/task-fake.service';
import { CreateTaskDto, Task } from '../models/task.model';

type ViewMode = 'list' | 'form';

@Component({
  selector: 'app-task-manager',
  standalone: true,
  imports: [TaskListComponent, TaskFormComponent],
  templateUrl: './task-manager.component.html',
})
export class TaskManagerComponent {
  private readonly taskService = inject(TaskFakeService);

  // Reactive task list from service (Signal)
  readonly tasks = this.taskService.tasks;

  // Local UI state
  viewMode     = signal<ViewMode>('list');
  selectedTask = signal<Task | null>(null);

  handleCreate(): void {
    this.selectedTask.set(null);
    this.viewMode.set('form');
  }

  handleEdit(task: Task): void {
    this.selectedTask.set(task);
    this.viewMode.set('form');
  }

  handleDelete(id: number): void {
    this.taskService.deleteTask(id);
  }

  handleSave(data: CreateTaskDto): void {
    const current = this.selectedTask();
    if (current) {
      this.taskService.updateTask(current.id, data); // UPDATE
    } else {
      this.taskService.createTask(data);             // CREATE
    }
    this.viewMode.set('list');
    this.selectedTask.set(null);
  }

  handleCancel(): void {
    this.viewMode.set('list');
    this.selectedTask.set(null);
  }
}
