// Simulador de Cajero Automático
function cajero(accion, saldo, monto) {
  if (accion === "retirar" && monto <= saldo) return saldo - monto;
  if (accion === "depositar") return saldo + monto;
  return saldo;
}
// Ejemplo de uso
console.log(cajero("retirar", 1000, 200));
