// Suma de Matrices
function sumarMatrices(a, b) {
  let resultado = [];
  for (let i = 0; i < a.length; i++) {
    resultado[i] = [];
    for (let j = 0; j < a[0].length; j++) {
      resultado[i][j] = a[i][j] + b[i][j];
    }
  }
  return resultado;
}
// Ejemplo de uso
console.log(sumarMatrices([[1,2],[3,4]], [[5,6],[7,8]]));
