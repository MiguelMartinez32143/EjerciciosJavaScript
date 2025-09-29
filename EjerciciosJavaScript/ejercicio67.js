// Diagonal Principal
function sumaDiagonal(matriz) {
  let suma = 0;
  for (let i = 0; i < matriz.length; i++) suma += matriz[i][i];
  return suma;
}
// Ejemplo de uso
console.log(sumaDiagonal([[1,2,3],[4,5,6],[7,8,9]]));
