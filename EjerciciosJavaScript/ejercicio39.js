// Conversor de Bases
function convertirBases(numero) {
  return {
    binario: numero.toString(2),
    hexadecimal: numero.toString(16)
  };
}
// Ejemplo de uso
console.log(convertirBases(255));
