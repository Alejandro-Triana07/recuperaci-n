import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../models/Task.model';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent {

  // Recibe la lista de tareas desde el componente padre (AppComponent)
  @Input() tasks: Task[] = [];

  // Emite el id de la tarea que se desea eliminar al padre
  @Output() taskDeleted = new EventEmitter<number>();

  // Emite el id de la tarea que se desea marcar como completada
  @Output() taskCompleted = new EventEmitter<number>();

  // Método para emitir el id de eliminación
  deleteTask(id: number) {
    this.taskDeleted.emit(id);
  }

  // Método para emitir el id de completado
  completeTask(id: number) {
    this.taskCompleted.emit(id);
  }

  // Retorna una clase CSS según la prioridad para colorear la tarjeta
  getPriorityClass(priority: string): string {
    if (priority === 'Alta') return 'priority-alta';
    if (priority === 'Media') return 'priority-media';
    return 'priority-baja';
  }
}