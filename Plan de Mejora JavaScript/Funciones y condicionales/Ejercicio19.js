const verificarAcceso = (edad) => edad>=18 ?"permitido":"Denegado"
console.log("17 años:", verificarAcceso(17))
console.log("18 años:", verificarAcceso(18))