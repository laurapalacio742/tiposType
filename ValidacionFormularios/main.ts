import { Campo } from "./campoFormulario"

function validar(campos: Campo[]) {
  return campos.filter(c => c.valor === "" || c.valor == null).map(c => c.nombre)
}

const lista = [
  { nombre: "nombre", tipo: "texto", valor: "" },
  { nombre: "edad", tipo: "numero", valor: 20 }
]

console.log(validar(lista))
