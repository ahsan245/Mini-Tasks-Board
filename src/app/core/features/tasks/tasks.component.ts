import { Component } from '@angular/core';
import { Task } from './tasks.model';
import { TaskService } from './task.service';
import { FormsModule } from '@angular/forms';
import { TaskListComponent } from '../task-list/task-list.component';
import { TaskDetailComponent } from '../task-detail/task-detail.component';
import { TaskFormComponent } from '../task-form/task-form.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css'],
  providers: [TaskService],
  standalone: true,
  imports: [
    FormsModule,
    TaskListComponent,
    TaskDetailComponent,
    TaskFormComponent,
    CommonModule,
  ],
})
export class TasksComponent {
  tasks: Task[] = [];
  selected?: Task;
  filter = 'all';

  constructor(public taskService: TaskService) {
    this.tasks = this.taskService.getAll();
  }
  getAll() {
    this.tasks = this.taskService.getAll();
  }
  add(task: Task) {
    this.taskService.add(task);
  }

  select(task: Task) {
    this.selected = task;
  }
  delete(id: number) {
    this.taskService.delete(id);
    this.getAll();
  }
}
