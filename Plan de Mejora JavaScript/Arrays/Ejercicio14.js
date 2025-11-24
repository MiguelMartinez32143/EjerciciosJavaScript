let precios = [100, 250, 399, 75]
let nuevosPrecios = precios.map(precio => precio + 20)
//a diferencia de "filter" el metodo "map" transorma todos los elementos del array
console.log(`Precios antiguos ${precios}`)
console.log(`Nuevos precios: ${nuevosPrecios}`)