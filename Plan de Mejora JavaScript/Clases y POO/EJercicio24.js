function cualEsMayor(a, b){
    let mayor;
    if (a > b){
        mayor = a;
    } 
    else {
        mayor = b;
    }
    return mayor;
}
let mayor = cualEsMayor(10, 5)
console.log(mayor)