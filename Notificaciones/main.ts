import { Notificacion } from "./notificacion"

function enviar(n: Notificacion) {
  if (n.tipo === "email") console.log("Email a", n.correo)
  else console.log("SMS a", n.numero)
}

enviar({ tipo: "email", correo: "ana@mail.com" })
