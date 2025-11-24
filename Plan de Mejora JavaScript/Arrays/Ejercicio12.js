let matriz = [
    [2,4,5],
    [4,3,5],
    [1,1,4]
]

function imprimirMatriz(array){
    for (let i = 0;i < array.length;i++){
        //se hace una comparacion para conseguir la fila del primer numero
        for (let j = 0;j<array[i].length;j++){
            //Otra comparacion para el columna del numero
            console.log(`[${i}][${j}] = [${array[i][j]}]`)
            //se imprime fila, columna y el numero al que pertenece esos indices
        }
    }
}

imprimirMatriz(matriz)