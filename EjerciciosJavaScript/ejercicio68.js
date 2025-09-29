// Buscar y Reemplazar
function buscarReemplazar(arr, buscar, reemplazar) {
  return arr.map(x => x === buscar ? reemplazar : x);
}
// Ejemplo de uso
console.log(buscarReemplazar([1,2,3,2,4], 2, 9));
