export type Pago = 
  | { metodo: "tarjeta", numero: string }
  | { metodo: "transferencia", cuenta: string }
  | { metodo: "efectivo" }
