import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../tasks/tasks.model';
import { TaskService } from '../tasks/task.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
  standalone:true,
  imports:[FormsModule,CommonModule]
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];
  @Input() filter: string = 'all';
  @Output() select = new EventEmitter<Task>();
  @Output() remove = new EventEmitter<number>();


  constructor(public taskService: TaskService) {
  }


}
