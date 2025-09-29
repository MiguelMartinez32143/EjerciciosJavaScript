// Combinar Arrays Ordenados
function combinarArrays(a, b) {
  return [...a, ...b].sort((x,y) => x - y);
}
// Ejemplo de uso
console.log(combinarArrays([1,3,5], [2,4,6]));
