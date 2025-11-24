let temperaturas = [5, 10, 15, 20, 25, 30, 35];
let temperaturasBajas = temperaturas.filter(temperatura => temperatura<=20)
//Se llama al metodo filter donde se crea una funcion donde discrimine los datos y los almacene segun corresponda
console.log(temperaturasBajas)