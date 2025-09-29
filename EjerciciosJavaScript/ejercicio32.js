// Sistema de Transporte
function calcularTarifa(medio, distancia) {
  let tarifaBase = medio === "bus" ? 1000 : medio === "taxi" ? 3000 : 2000;
  return tarifaBase + distancia * (medio === "taxi" ? 500 : 200);
}
// Ejemplo de uso
console.log(calcularTarifa("bus", 10));
