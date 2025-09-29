// Frecuencia de Elementos
function frecuencia(arr) {
  let freq = {};
  for (let num of arr) freq[num] = (freq[num] || 0) + 1;
  return freq;
}
// Ejemplo de uso
console.log(frecuencia([1,2,2,3,3,3]));
