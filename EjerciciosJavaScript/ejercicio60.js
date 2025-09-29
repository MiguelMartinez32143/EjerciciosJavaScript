// Criba de Eratóstenes
function cribaEratostenes(n) {
  let primos = Array(n+1).fill(true);
  primos[0] = primos[1] = false;
  for (let i = 2; i*i <= n; i++) {
    if (primos[i]) {
      for (let j = i*i; j <= n; j += i) primos[j] = false;
    }
  }
  return primos.map((v,i) => v ? i : null).filter(x => x);
}
// Ejemplo de uso
console.log(cribaEratostenes(50));
