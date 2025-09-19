export interface Comunicado {
  id: number;
  titulo: string;
  contenido: string;
  fecha: string;
  tipo: 'circular' | 'horario' | 'informacion';
}

export interface PQR {
  id: number;
  nombre: string;
  email: string;
  tipo: 'peticion' | 'queja' | 'reclamo';
  asunto: string;
  descripcion: string;
  fecha: string;
}

export interface Nota {
  materia: string;
  nota1: number;
  nota2: number;
  nota3: number;
  porcentaje1: number;
  porcentaje2: number;
  porcentaje3: number;
}

export interface Actividad {
  id: number;
  titulo: string;
  descripcion: string;
  fecha: string;
  tipo: 'tarea' | 'examen' | 'evento' | 'entrega';
  materia?: string;
  grado: string;
}

export interface Usuario {
  email: string;
  nombre: string;
  rol: 'estudiante' | 'padre' | 'coordinador';
}