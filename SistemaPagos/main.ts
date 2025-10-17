import { Pago } from "./pago"

function validar(p: Pago) {
  if (p.metodo == "efectivo") console.log("Pago en efectivo")
  else console.log("Pago con", p.metodo)
}

validar({ metodo: "efectivo" })
