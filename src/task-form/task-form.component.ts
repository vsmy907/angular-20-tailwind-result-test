import {
  Component,
  OnInit,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateTaskDto, Task, TaskStatus } from '../models/task.model';
import { TaskFakeService } from '../services/task-fake.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.component.html',
})
export class TaskFormComponent implements OnInit {
  private readonly fb          = inject(FormBuilder);
  private readonly taskService = inject(TaskFakeService);

  task     = input<Task | null>(null);
  onSave   = output<CreateTaskDto>();
  onCancel = output<void>();

  readonly statuses: TaskStatus[] = this.taskService.statuses;



  get isEditMode(): boolean {
    return this.task() !== null;
  }

  constructor() {
    // sync form when task input changes
   
  }

  ngOnInit(): void {}

  submit(): void {
   
  }

 
}
