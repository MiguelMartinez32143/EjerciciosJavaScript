// Números Pares
function numerosPares(n) {
  let pares = [];
  for (let i = 2; pares.length < n; i += 2) pares.push(i);
  return pares;
}
// Ejemplo de uso
console.log(numerosPares(5));
