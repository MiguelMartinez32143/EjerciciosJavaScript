function clasificarNota(nota){
    if(nota>=70){
        return "Aprobado"
    } else if(nota >= 50){
        return "Debe Mejorar"
    } else {
        return "Reprobado"
    }
}
