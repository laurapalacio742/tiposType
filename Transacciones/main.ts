import { Transaccion } from "./transaccion"

function totalPorTipo(lista: Transaccion[]) {
  let r = { ingreso: 0, egreso: 0 }
  lista.forEach(t => r[t.tipo] += t.monto)
  return r
}

const datos = [
  { monto: 100, tipo: "ingreso" },
  { monto: 50, tipo: "egreso" }
]

console.log(totalPorTipo(datos))
