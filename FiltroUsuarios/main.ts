import { Usuario } from "./usuario"

function filtrar(lista: Usuario[]) {
  return lista.filter(u => u.edad >= 18 && u.activo && u.rol != "visitante")
}

const usuarios = [
  { nombre: "Ana", edad: 20, activo: true, rol: "editor" },
  { nombre: "Luis", edad: 15, activo: true, rol: "visitante" }
]

console.log(filtrar(usuarios))
