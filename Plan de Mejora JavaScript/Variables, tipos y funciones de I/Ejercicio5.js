const TASA_IMPUESTO = 0.15
let precio = parsefloat(prompt("Ingresar el precio"))

if (!isNaN(precio)){
    let impuesto = precio * TASA_IMPUESTO
    console.log(`El impuesto del precio base es ${impuesto}`)
} else {
    console.log("Ingrese unicamente numeros")
}
    
