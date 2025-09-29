// Sistema de Puntos
function calcularPuntos(compra) {
  return compra >= 100 ? compra / 10 : compra / 20;
}
// Ejemplo de uso
console.log(calcularPuntos(200));
