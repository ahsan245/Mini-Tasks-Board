import { Injectable } from '@angular/core';
import { Task, TaskStatus } from './tasks.model';

@Injectable()
export class TaskService {
  private tasks: Task[] = [
    { id: 1, title: 'Learn Angular', status: 'todo',description:'This is the First Task' },
    { id: 2, title: 'Build Project', status: 'in-progress',description:'This is for 2nd Week' },
  ];

  getAll() {
    return this.tasks;
  }

  add(task: Task) {
    this.tasks.push(task);
  }

  delete(id: number) {
     this.tasks = this.tasks.filter((t)=>t.id != id);
  }

  toggleStatus(task: Task) {
    const order: TaskStatus[] = ['todo', 'in-progress', 'done'];
    const idx = order.indexOf(task.status);
    task.status = order[(idx + 1) % order.length];
  }
}
