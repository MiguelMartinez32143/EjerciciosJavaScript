//1. agregar tareas
//2. Marcar tareas como completadas 
//3.Mostrar estadisitcas: total de tareas, tareas completadas, tareas, pendientes
class GestionTareas{
    constructor(){
        this.tareas = [
            "Estudiar js", "Ir al gym", "Comprar"
        ]
    }
    agregarTareas(tarea){
        this.tareas.push(tarea)
        console.log("Tarea agregada con exito\n", this.tareas)
    }
    marcarCompletada(indice){
        let tarea = this.tareas[indice]
        let nuevaTarea = "7 " + tarea;
        this.tareas[indice] = nuevaTarea
        console.log(`Tarea Completada ${this.tareas[indice]}`)
    }
    estadisticas(){

        let tareasCompletadas = this.tareas.filter(tarea => tarea.startsWith("7 "))
        let tareasPendientes = this.tareas.filter(tarea => !tarea.startsWith("7 "))
        console.log(`Total: ${this.tareas.length} 
            \nCompletadas: ${tareasCompletadas.length} 
            \nPendientes: ${tareasPendientes.length}`)
    }
}
let gestor = new GestionTareas();
gestor.agregarTareas("Mi primera tarea")
gestor.marcarCompletada(2)
gestor.estadisticas()