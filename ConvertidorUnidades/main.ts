import { Unidad } from "./convertidor"

function convertir(v: number, d: Unidad, h: Unidad) {
  const f = { cm: 0.01, m: 1, km: 1000 }
  return (v * f[d]) / f[h]
}

console.log(convertir(100, "cm", "m"))
