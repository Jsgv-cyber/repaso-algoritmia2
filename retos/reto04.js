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

// Referencias y copias

const alias = producto;
alias.stock = 5;

console.log(producto.stock);

const copia = { ...producto };
copia.stock = 100;

console.log(producto.stock);

// Arreglos

const carrito = ["Lapiz HB", "Regla 30 cm"];

console.log(carrito[0]);
console.log(carrito.length);
console.log(carrito.length - 1);

carrito[0] = "Lapiz 2B";

// Recorrer con for

for (let i = 0; i < carrito.length; i++) {
    console.log(i, carrito[i]);
}

// Recorrer con for...of

for (const item of carrito) {
    console.log(item);
}

// Agregar al final con push()

carrito.push("Cuaderno");
console.log(carrito);

// Quitar el último con pop()

carrito.pop();
console.log(carrito);

// Agregar al inicio con unshift()

carrito.unshift("Borrador");
console.log(carrito);

// Quitar el primero con shift()

carrito.shift();
console.log(carrito);