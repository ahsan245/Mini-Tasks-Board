import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../tasks/tasks.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.component.html',
  styleUrls: ['./task-detail.component.css'],
  standalone:true,
  imports:[CommonModule]
})
export class TaskDetailComponent {
  @Input() task?: Task;
  @Output() close = new EventEmitter<void>();
}
