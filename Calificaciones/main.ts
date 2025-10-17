import { Nota } from "./calificacion"

function promedio(notas: Nota[]) {
  let suma = 0
  notas.forEach(n => suma += n.nota)
  return suma / notas.length
}

const lista = [
  { categoria: "tareas", nota: 4 },
  { categoria: "quices", nota: 3 }
]

console.log(promedio(lista))
