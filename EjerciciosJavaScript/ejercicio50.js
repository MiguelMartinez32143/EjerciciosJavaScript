// Palíndromo
function esPalindromo(cadena) {
  let str = cadena.toString().toLowerCase();
  return str === str.split("").reverse().join("");
}
// Ejemplo de uso
console.log(esPalindromo("oso"));
