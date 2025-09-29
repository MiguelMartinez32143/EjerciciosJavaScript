// Números Perfectos
function numerosPerfectos(limite) {
  let res = [];
  for (let n = 2; n <= limite; n++) {
    let suma = 0;
    for (let i = 1; i < n; i++) if (n % i === 0) suma += i;
    if (suma === n) res.push(n);
  }
  return res;
}
// Ejemplo de uso
console.log(numerosPerfectos(1000));
