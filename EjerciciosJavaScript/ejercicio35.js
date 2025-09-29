// Sistema de Nómina
function calcularNomina(salario, tipoContrato) {
  return tipoContrato === "fijo" ? salario : salario * 0.9;
}
// Ejemplo de uso
console.log(calcularNomina(2000, "fijo"));
