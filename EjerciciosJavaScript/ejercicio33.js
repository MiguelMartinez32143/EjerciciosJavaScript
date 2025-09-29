// Conversor de Tiempo
function convertirTiempo(segundos) {
  return {
    minutos: segundos / 60,
    horas: segundos / 3600
  };
}
// Ejemplo de uso
console.log(convertirTiempo(3600));
