class producto{
    constructor(nombre, precio, stock){
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock
    }
    vender(cantidad){
        let unidadesRestantes =  this.stock - cantidad
        
        this.stock = unidadesRestantes
        console.log(`producto vendido:${this.nombre}`)
        return this.stock
    }

}
let tiendaBarrotes = new producto("tesla", 2, 4)
tiendaBarrotes.vender(2)