export interface Usuario {
  nombre: string
  edad: number
  activo: boolean
  rol: "admin" | "editor" | "visitante"
}
