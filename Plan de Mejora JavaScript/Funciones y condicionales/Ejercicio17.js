function esMayorDeEdad(Edad){
    if(edad>=18){
        return true
    } else{
        return false
    }
}

//Version simplificada
function esMayorDeEdadSimple(edad){
    return edad => 18;
}