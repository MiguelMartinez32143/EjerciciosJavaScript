// Números Primos
function numerosPrimos(n) {
  let primos = [];
  let num = 2;
  while (primos.length < n) {
    if (esPrimo(num)) primos.push(num);
    num++;
  }
  return primos;
}
function esPrimo(num) {
  for (let i = 2; i <= Math.sqrt(num); i++) if (num % i === 0) return false;
  return num > 1;
}
// Ejemplo de uso
console.log(numerosPrimos(5));
