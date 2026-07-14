const Usuario = require("./usuario");
const Producto = require("./producto");
const Carrito = require("./carrito");
const { esEmailValido } = require("./utilidades");

const usuario = new Usuario("Tatiana", "tatiana@gmail.com", true);

console.log(esEmailValido(usuario.email));

const p1 = new Producto("arroz", 50000, "granos", 10);
const p2 = new Producto("lenteja", 120000, "granos", 2);
const carrito = new Carrito(usuario);

console.log(carrito.agregar(p1, 2));
console.log(carrito.agregar(p2, 5));
console.log(carrito.recibo());