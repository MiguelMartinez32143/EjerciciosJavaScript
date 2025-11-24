//Enunciado: Crea un sistema de registro de estudiantes que guarde y cargue datos desde un archivo JSON. Debe
//permitir agregar estudiantes, calcular promedios, y persistir los datos.
class Estudiante{
    constructor(estudiante, promedio){
        this.estudiante=estudiante
        this.promedio=promedio
    }

    promedio() {
    const suma = this.calificaciones.reduce(
    (acc, cal) => acc + cal, 0
    );
    return (suma / this.calificaciones.length).toFixed(2);
    }
}