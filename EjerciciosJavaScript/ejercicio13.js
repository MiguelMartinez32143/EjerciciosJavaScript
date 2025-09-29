// Suma de Dígitos
const num = 1234;
let suma = 0;
for (const digito of num.toString()) {
  suma += parseInt(digito);
}
console.log("Suma de dígitos:", suma);