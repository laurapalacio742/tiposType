import { Producto } from "./producto"

function bajo(p: Producto) {
  if (p.categoria == "alimentos") return p.cantidad < 20
  if (p.categoria == "tecnología") return p.cantidad < 5
  return p.cantidad < 50
}

console.log(bajo({ nombre: "Pan", categoria: "alimentos", cantidad: 10 }))
