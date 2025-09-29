// Calculadora de Interés Simple
const capital = 1000;
const tasa = 5; // % anual
const tiempo = 2; // años
const interes = (capital * tasa * tiempo) / 100;
console.log("Interés:", interes);
console.log("Monto total:", capital + interes);