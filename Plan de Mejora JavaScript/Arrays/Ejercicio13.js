let colaClientes = ["Migel", "Eduardo", "Ivan"]
console.log(`Clientes en la cola: \n${colaClientes}`)
//Se inicializa el array con 3 clientes
let atendido = colaClientes.shift();
console.log(`Cliente atendido: ${atendido}`)
console.log(`Clientes en la cola: \n${colaClientes}`)
// se usa el metodo shift para eliminar un cloiente de el primer array y agregarlo en otro
colaClientes.unshift("Clientes prioritarios");
console.log(`Clientes en la cola: \n${colaClientes}`)
//Por ultimo se agrega al inicio
