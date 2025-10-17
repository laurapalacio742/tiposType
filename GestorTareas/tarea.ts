export interface Tarea {
  id: number
  descripcion: string
  estado: "pendiente" | "en_progreso" | "finalizada"
}
