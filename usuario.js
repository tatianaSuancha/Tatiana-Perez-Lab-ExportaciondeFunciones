class Usuario {
    constructor(nombre, email, esVip) {
    this.nombre = nombre;
    this.email = email;
    this.esVip = esVip;  
    }

    saludo (){
        return `Un cordial saludo ${this.nombre}`;
    }
}

module.exports = Usuario