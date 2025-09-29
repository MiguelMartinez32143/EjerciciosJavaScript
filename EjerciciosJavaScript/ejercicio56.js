// Promedio de Array
function promedio(arr) {
  return arr.reduce((a,b) => a+b, 0) / arr.length;
}
// Ejemplo de uso
console.log(promedio([5,3,8,4,2]));
