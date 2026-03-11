import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
// FormsModule es necesario para usar [(ngModel)] en los formularios
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { TaskFormComponent } from './components/TaskForm/Task-form.component';
import { TaskListComponent } from './components/TaskList/Task-list.component';

@NgModule({
  declarations: [
    AppComponent,
    TaskFormComponent,  // Registramos el componente del formulario
    TaskListComponent   // Registramos el componente de la lista
  ],
  imports: [
    BrowserModule,
    FormsModule         // Necesario para [(ngModel)]
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }