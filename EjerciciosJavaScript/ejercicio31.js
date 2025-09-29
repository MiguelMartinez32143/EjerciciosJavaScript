// Calculadora de Impuestos
function calcularImpuestos(ingreso) {
  if (ingreso <= 1000) return ingreso * 0.05;
  if (ingreso <= 5000) return ingreso * 0.1;
  return ingreso * 0.2;
}
// Ejemplo de uso
console.log(calcularImpuestos(3000));
