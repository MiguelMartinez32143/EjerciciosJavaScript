let pilaLibros = ["Ego", "Atomic habits", "LDA"]
console.log(`Libros Totales: ${pilaLibros.length}`)
//el metodo length suma los indices de cada datos en el array

pilaLibros.push("Moby Dick")
console.log(pilaLibros)
console.log(`Despues de el metodo push \n Libros Totales: ${pilaLibros.length}`)
//el metodo push agregar un dato al array en el ultimo indice

pilaLibros.pop()
console.log(pilaLibros)
console.log(`Despues de el metodo push \n Libros Totales: ${pilaLibros.length}`)
//el metodo push elimina el ultimo dato del array segun indice