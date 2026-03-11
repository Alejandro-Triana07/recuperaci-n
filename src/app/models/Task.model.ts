// Interfaz que define la estructura de una tarea
export interface Task {
  id: number;
  title: string;
  description: string;
  priority: string; // 'Alta', 'Media', 'Baja'
  completed: boolean;
}