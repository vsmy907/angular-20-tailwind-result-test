import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Task, TaskStatus } from '../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './task-list-component.html',
})
export class TaskListComponent {
  tasks = input.required<Task[]>();

  onCreate = output<void>();
  onEdit   = output<Task>();
  onDelete = output<number>();

  statusClass(status: TaskStatus): string {
    const map: Record<TaskStatus, string> = {
      'To Do': 'bg-gray-100 text-gray-700',
      'Doing': 'bg-blue-100 text-blue-700',
      'Done':  'bg-green-100 text-green-700',
    };
    return map[status];
  }
}
