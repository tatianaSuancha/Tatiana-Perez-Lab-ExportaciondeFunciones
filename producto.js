class Producto {
    constructor(nombre, precio, categoria, stock) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;//aqui son cantidades

    }

    hayStock(cantidad){
    return this.stock >= cantidad;
    }

    ficha() {
    return `El producto ${this.nombre} de la categoría ${this.categoria} tiene un precio de ${this.precio} y ${this.stock} unidades en stock`;
    }
}
module.exports = Producto;