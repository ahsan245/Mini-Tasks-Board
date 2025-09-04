import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app/app-routing.module';
import { AppComponent } from './app/app.component'

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(FormsModule, AppRoutingModule)
  ]
}).catch(err => console.error(err));
