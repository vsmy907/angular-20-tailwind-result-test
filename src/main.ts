import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { TaskManagerComponent } from './task-manager/task-manager.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskManagerComponent],
  template: `
    <main class="min-h-screen bg-gray-50 p-8">
      <app-task-manager />
    </main>
  `,
  styleUrl: './global_styles.css',
})
export class App {}

bootstrapApplication(App);
