import { Cambio } from "./cambioUsuario"

function contar(cambios: Cambio[]) {
  let r: any = { nombre: 0, correo: 0, contraseña: 0 }
  cambios.forEach(c => r[c]++)
  return r
}

console.log(contar(["nombre", "correo", "correo"]))
