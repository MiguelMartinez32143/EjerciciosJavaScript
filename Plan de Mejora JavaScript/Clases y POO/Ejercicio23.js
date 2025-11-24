class auto {
    constructor(marca, modelo){
        this.marca = marca;
        this.modelo = modelo;
    }
    obtenerDescripcion(){
        return `Marca ${this.marca}, Modelo ${this.modelo}`
    }
}

class vehiculoElectrico extends auto{
    constructor(marca, modelo, autonomiaBateria){
        super(marca, modelo);
        this.autioniaateria = autonomiaBateria
    }

    
    mostrarInfor(){
        return `${super.obtenerDescripcion()}, Autonomia: ${this.autonomiaBateria}KM`
    }
}
const tesla = new vehiculoElectrico("Tesla", "model 3", 500);
console.log(tesla.mostrarInfor())
