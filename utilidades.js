function formatearPrecio(precio) {
    return "$ " + precio.toLocaleString("es-CO");      
}
//la funcion includes aydua a saber si encuentra una letra y devuelve true or false
function esEmailValido(email) {
    return email.includes("@") && email.includes(".");    
}

function calcularDescuento(precio, porcentaje) {
    let total = precio -(precio*(porcentaje/100))
    return total
}

module.exports = {
    formatearPrecio,
    esEmailValido,
    calcularDescuento
};