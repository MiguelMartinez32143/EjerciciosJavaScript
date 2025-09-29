// Calculadora de Calorías
function calcularCalorias(actividad, tiempo) {
  const caloriasPorMin = { correr: 10, nadar: 8, caminar: 4 };
  return (caloriasPorMin[actividad] || 5) * tiempo;
}
// Ejemplo de uso
console.log(calcularCalorias("correr", 30));
