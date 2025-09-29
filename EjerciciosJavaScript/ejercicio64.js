// Unión e Intersección de Arrays
function unionInterseccion(a, b) {
  let union = [...new Set([...a, ...b])];
  let interseccion = a.filter(x => b.includes(x));
  return { union, interseccion };
}
// Ejemplo de uso
console.log(unionInterseccion([1,2,3], [2,3,4]));
