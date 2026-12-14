const producto = {
    codigo: "P-001",
    nombre: "Cuaderno argollado",
    precio: 8500,
    stock: 12,
    categoria: "cuadernos",
    proveedor: {
        nombre: "Distribuidora Norte",
        telefono: "604 444 1234"
    },
    describir() {
        return `${this.nombre} (${this.codigo}) - $${this.precio} - ${this.stock} uds`;
    }
};



const campo = "categoria";

console.log(producto.nombre);
console.log(producto[campo]);
console.log(producto.proveedor.nombre);



producto.precio = 9000;
producto.color = "azul";



console.log(producto.describir());
console.log("stock" in producto);
console.log(producto.descuento);


for (let clave in producto) {
    if (typeof producto[clave] === "function" || typeof producto[clave] === "object") {
        continue;
    }

    console.log(`${clave}: ${producto[clave]}`);
}



const alias = producto;
alias.stock = 5;

console.log(producto.stock); // predicción: 5

const copia = { ...producto };
copia.stock = 100;

console.log(producto.stock); // predicción: 5