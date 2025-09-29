// Rotación de Array
function rotarArray(arr, k) {
  k = k % arr.length;
  return arr.slice(-k).concat(arr.slice(0, -k));
}
// Ejemplo de uso
console.log(rotarArray([1,2,3,4,5], 2));
