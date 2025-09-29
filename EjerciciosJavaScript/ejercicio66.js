// Matriz Transpuesta
function transpuesta(matriz) {
  return matriz[0].map((_, i) => matriz.map(row => row[i]));
}
// Ejemplo de uso
console.log(transpuesta([[1,2,3],[4,5,6]]));
