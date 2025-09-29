// Elementos Únicos
function elementosUnicos(arr) {
  return arr.filter((item, index) => arr.indexOf(item) === arr.lastIndexOf(item));
}
// Ejemplo de uso
console.log(elementosUnicos([1,2,2,3,4,4,5]));
