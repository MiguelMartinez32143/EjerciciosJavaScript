const texto1 = "150metros" 
console.log(parseInt(texto1))//Elimina los caracteres que no puedan convertirse en un numero si estos estan despues de iniciar sobre un numero
const texto2 = "3.14"
console.log(parseInt(texto2))//Como se especifica solo datos enteros elimina los decimales
const texto3 = "ab123"
console.log(parseInt(texto3))//Ya que hay un string antes de los numeros devuel un valor NaN (Not a Number)
const texto4 = "0.99"
console.log(parseInt(texto4))//Elimina los decimales
