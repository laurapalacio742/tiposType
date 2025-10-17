import { Tarea } from "./tarea"

function tareasActivas(lista: Tarea[]) {
  return lista.filter(t => t.estado !== "finalizada")
}

const tareas: Tarea[] = [
  { id: 1, descripcion: "Estudiar", estado: "pendiente" },
  { id: 2, descripcion: "Dormir", estado: "finalizada" }
]

console.log(tareasActivas(tareas))
