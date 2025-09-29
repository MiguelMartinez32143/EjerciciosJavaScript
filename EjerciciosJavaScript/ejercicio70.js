// Elementos Faltantes en Secuencia
function elementosFaltantes(arr) {
  let faltantes = [];
  let max = Math.max(...arr);
  for (let i = 1; i <= max; i++) {
    if (!arr.includes(i)) faltantes.push(i);
  }
  return faltantes;
}
// Ejemplo de uso
console.log(elementosFaltantes([1,2,4,6]));
