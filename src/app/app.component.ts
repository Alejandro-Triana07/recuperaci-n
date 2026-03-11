import { Component } from '@angular/core';
import { Task } from './models/Task.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  // ─── ESTADO CENTRAL ───────────────────────────────────────────────
  // Arreglo principal que almacena todas las tareas de la aplicación
  tasks: Task[] = [];

  // ─── FILTRO Y ORDEN ───────────────────────────────────────────────
  // Filtro activo: 'todas', 'completadas' o 'pendientes'
  activeFilter: string = 'todas';

  // Orden activo: '' (sin orden), 'prioridad' o 'estado'
  activeOrder: string = '';

  // ─── CONTADORES (getters calculados dinámicamente) ─────────────────
  get totalTasks(): number {
    return this.tasks.length;
  }

  get totalCompleted(): number {
    return this.tasks.filter(t => t.completed).length;
  }

  get totalPending(): number {
    return this.tasks.filter(t => !t.completed).length;
  }

  // ─── LISTA FILTRADA Y ORDENADA ─────────────────────────────────────
  // Esta propiedad se usa en el template para mostrar las tareas
  // según el filtro y orden seleccionados
  get filteredTasks(): Task[] {
    // 1. Aplicamos el filtro
    let result = this.tasks;

    if (this.activeFilter === 'completadas') {
      result = this.tasks.filter(t => t.completed);
    } else if (this.activeFilter === 'pendientes') {
      result = this.tasks.filter(t => !t.completed);
    }

    // 2. Aplicamos el orden (sobre una copia para no mutar el arreglo original)
    result = [...result];

    if (this.activeOrder === 'prioridad') {
      // Ordenamos Alta > Media > Baja
      const orden: { [key: string]: number } = { Alta: 1, Media: 2, Baja: 3 };
      result.sort((a, b) => orden[a.priority] - orden[b.priority]);
    } else if (this.activeOrder === 'estado') {
      // Completadas primero
      result.sort((a, b) => (b.completed ? 1 : 0) - (a.completed ? 1 : 0));
    }

    return result;
  }

  // ─── MÉTODOS ──────────────────────────────────────────────────────

  // Recibe la tarea emitida por TaskFormComponent y la agrega al arreglo
  onTaskCreated(task: Task) {
    this.tasks.push(task);
  }

  // Recibe el id emitido por TaskListComponent y elimina la tarea del arreglo
  onTaskDeleted(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  // Recibe el id emitido por TaskListComponent y cambia el estado de la tarea
  onTaskCompleted(id: number) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = true;
    }
  }

  // Cambia el filtro activo
  setFilter(filter: string) {
    this.activeFilter = filter;
  }

  // Cambia el orden activo
  setOrder(order: string) {
    this.activeOrder = order;
  }
}