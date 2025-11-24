class auto {
    constructor(marca, modelo){
        this.marca = marca;
        this.modelo = modelo;
    }
    obtenerDescripcion(){
        return `Marca ${this.marca}, Modelo ${this.modelo}`
    }
}

const miauto = new auto("Toyota", "Corolla")
console.log(miauto.obtenerDescripcion())