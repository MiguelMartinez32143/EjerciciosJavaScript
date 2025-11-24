class Producto{
    constructor(nombre, precio, cantidad){
    this.nombre=nombre
    this.precio=precio
    this.cantidad=cantidad 
    }
    mostrarInfo(){
        return`Nombre del producto: ${this.nombre}
                    \nPrecio del producto: ${this.precio}
                    \Cantidad: ${this.cantidad}`
    }
    valorTotal(){
        return this.cantidad*this.precio
    }
    categoriaBase(){
        return "General"
    }

    
}
class ProductoElectronico extends Producto{
    constructor(nombre, precio, garantia, cantidad){
    super(nombre, precio, cantidad)
    this.garantia = garantia;
    this.categoria = "Electronica"
    }
    mostrarInfo(){
        return `${super.mostrarInfo()} \nGarantia: ${this.garantia}`

    } 


}

class ProductoAlimenticio extends Producto{
    constructor(nombre, precio, fechaVencimiento, cantidad){
    super(nombre, precio, cantidad)
    this.fechaVencimiento = fechaVencimiento;
    this.categoria = "Alimentos"
    }
    mostrarInfo(){
        return `${super.mostrarInfo()} Fecha de vencimiento: ${this.fechaVencimiento}`

    }
}

    class Inventario {
        constructor() {
            this.productos = [];
            }

        agregar(producto) {
            this.productos.push(producto);
            }

        buscarPorCategoria(categoria) {
            return this.productos.filter(
            p => p.categoria === categoria
            )};
        total(){
            let total = 0;
            for (let p of this.productos) {
                total += p.valorTotal();
            }
            return total;

        }
        }
    