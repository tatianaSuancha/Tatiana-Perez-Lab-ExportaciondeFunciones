const { formatearPrecio, calcularDescuento } = require("./utilidades");

class Carrito {

    constructor(usuario) {
        this.usuario = usuario;
        this.items = [];
    }

    agregar(producto,cantidad){

        if (!producto.hayStock(cantidad)) {
            return "sin stock";
        }

        this.items.push({
            producto: producto,
            cantidad: cantidad
        });
        return "Se agrego el producto";
    }

    subtotal(){
        let total = 0;
        for (let item of this.items) {
            total += item.producto.precio * item.cantidad;
        }
        return total;
    }

    total(){
        let subtotal = this.subtotal();
        if (this.usuario.esVip){
            return calcularDescuento(subtotal);
        }
        return subtotal;
    }

    recibo(){

        let texto = "Bienvenido(a): " + this.usuario.nombre + "\n";

        for (let item of this.items) {
            texto += item.producto.nombre +
                " x" + item.cantidad +
                " - " + formatearPrecio(item.producto.precio * item.cantidad) +
                "\n";
        }
        texto += "Total: " + formatearPrecio(this.total());
        return texto;
    }
}

module.exports = Carrito;