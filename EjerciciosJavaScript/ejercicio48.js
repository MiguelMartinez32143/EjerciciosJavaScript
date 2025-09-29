// Contador de Vocales
function contarVocales(texto) {
  let contador = 0;
  for (let letra of texto.toLowerCase()) {
    if ("aeiou".includes(letra)) contador++;
  }
  return contador;
}
// Ejemplo de uso
console.log(contarVocales("Hola Mundo"));
