// Multiplicación de Matrices
function multiplicarMatrices(a, b) {
  let resultado = [];
  for (let i = 0; i < a.length; i++) {
    resultado[i] = [];
    for (let j = 0; j < b[0].length; j++) {
      let suma = 0;
      for (let k = 0; k < a[0].length; k++) suma += a[i][k] * b[k][j];
      resultado[i][j] = suma;
    }
  }
  return resultado;
}
// Ejemplo de uso
console.log(multiplicarMatrices([[1,2]], [[3],[4]]));
