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

  form = this.fb.group({
    title:       ['', [Validators.required, Validators.minLength(3)]],
    description: [''],
    assignUser:  ['', Validators.required],
    status:      ['To Do' as TaskStatus, Validators.required],
  });

  get isEditMode(): boolean {
    return this.task() !== null;
  }

  constructor() {
    // sync form when task input changes
    effect(() => {
      const t = this.task();
      if (t) {
        this.form.patchValue({
          title:       t.title,
          description: t.description,
          assignUser:  t.assignUser,
          status:      t.status,
        });
      } else {
        this.form.reset({ status: 'To Do' });
      }
    });
  }

  ngOnInit(): void {}

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.onSave.emit({
      title:       v.title!,
      description: v.description ?? '',
      assignUser:  v.assignUser!,
      status:      v.status as TaskStatus,
    });
  }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!(c?.invalid && c.touched);
  }
}
