// Inversor de Número
function invertirNumero(num) {
  return parseInt(num.toString().split("").reverse().join(""));
}
// Ejemplo de uso
console.log(invertirNumero(123));
