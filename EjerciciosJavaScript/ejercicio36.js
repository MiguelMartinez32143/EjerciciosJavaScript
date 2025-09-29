// Clasificador de Triángulos
function clasificarTriangulo(a, b, c) {
  if (a === b && b === c) return "Equilátero";
  if (a === b || b === c || a === c) return "Isósceles";
  return "Escaleno";
}
// Ejemplo de uso
console.log(clasificarTriangulo(3, 3, 3));
