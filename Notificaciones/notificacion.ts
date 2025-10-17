export type Notificacion = 
  | { tipo: "email", correo: string }
  | { tipo: "sms", numero: string }
