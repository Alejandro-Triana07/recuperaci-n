import { Component, EventEmitter, Output } from '@angular/core';
import { Task } from '../../models/Task.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.scss']
})
export class TaskFormComponent {

  // Objeto temporal que almacena los datos del formulario
  newTask = {
    title: '',
    description: '',
    priority: 'Media'
  };

  // EventEmitter para enviar la tarea creada al componente padre (AppComponent)
  @Output() taskCreated = new EventEmitter<Task>();

  // Método que se ejecuta al hacer clic en "Agregar Tarea"
  addTask() {
    // Validación básica: el título no puede estar vacío
    if (!this.newTask.title.trim()) {
      alert('El título es obligatorio');
      return;
    }

    // Construimos el objeto Task que se enviará al padre
    // El id lo maneja el padre, aquí usamos Date.now() como valor temporal
    const task: Task = {
      id: Date.now(),
      title: this.newTask.title,
      description: this.newTask.description,
      priority: this.newTask.priority,
      completed: false
    };

    // Emitimos la tarea hacia el componente padre
    this.taskCreated.emit(task);

    // Limpiamos el formulario después de agregar
    this.newTask = { title: '', description: '', priority: 'Media' };
  }
}