// Fibonacci con Array
function fibonacci(n) {
  let serie = [0,1];
  for (let i = 2; i < n; i++) serie[i] = serie[i-1] + serie[i-2];
  return serie.slice(0,n);
}
// Ejemplo de uso
console.log(fibonacci(10));
