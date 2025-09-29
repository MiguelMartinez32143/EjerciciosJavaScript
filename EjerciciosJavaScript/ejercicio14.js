// Número Primo
const numero = 17;
let esPrimo = numero > 1;
for (let i = 2; i <= Math.sqrt(numero); i++) {
  if (numero % i === 0) {
    esPrimo = false;
    break;
  }
}
console.log(numero, esPrimo ? "es primo" : "no es primo");