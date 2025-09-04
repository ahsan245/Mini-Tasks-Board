import { Component, effect, EventEmitter, Output, signal } from '@angular/core';
import { Task } from '../tasks/tasks.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css'],
  imports: [CommonModule],
  standalone: true,
})
export class TaskFormComponent {
  @Output() create = new EventEmitter<Task>();
  title = signal('');
  description = signal('');
  lastCreated = signal<Task | null>(null);
  showPopup = signal(false);

constructor() {
  effect(() => {
    const task = this.lastCreated();
    console.log('Hello', task);
    if (task) {
      this.showPopup.set(true);
      setTimeout(() => this.showPopup.set(false), 2000);
    }
  }, { allowSignalWrites: true });
}


  addTask() {
    if (!this.title().trim()) return;
    const newTask: Task = {
      id: Date.now(),
      title: this.title(),
      status: 'todo',
      description: this.description(),
    };

    this.create.emit(newTask);
    this.lastCreated.set(newTask);

    this.title.set('');
    this.description.set('');
  }
}
