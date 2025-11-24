let numeros = [100, 200, 300, 400, 500]
function sumarArreglo(arreglo){
    let suma = 0
    for (let i = 0; i < arreglo.length; i++){
        suma += arreglo[i]
    }
    return suma
}
console.log(sumarArreglo(numeros))