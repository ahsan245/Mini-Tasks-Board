import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TasksComponent } from './tasks.component';
import { TasksRoutingModule } from './tasks-routing.module';
import { TaskDetailComponent } from '../task-detail/task-detail.component';
import { TaskListComponent } from '../task-list/task-list.component';
import { TaskFormComponent } from '../task-form/task-form.component';

@NgModule({

  imports: [
    CommonModule,
    FormsModule,
    TasksRoutingModule,
    TasksComponent,
    TaskDetailComponent,
    TaskListComponent,
    TaskFormComponent
  ]
})
export class TasksModule {}
