function calcularSubtotal(precio, cantidad) {
    return precio * cantidad;
}

function obtenerPorcentajeDescuento(cantidad) {
    if (cantidad >= 10) {
        return 15;
    } else if (cantidad >= 5) {
        return 10;
    } else {
        return 0;
    }
}

function calcularTotal(precio, cantidad) {
    const subtotal = calcularSubtotal(precio, cantidad);
    const porcentaje = obtenerPorcentajeDescuento(cantidad);
    const descuento = Math.round(subtotal * porcentaje / 100);
    const base = subtotal - descuento;

    return base + Math.round(base * 0.19);
}

const formatearPesos = (valor) => `$${valor}`;

function validarCantidad(cantidad) {
    if (typeof cantidad !== "number") {
        throw new Error("La cantidad debe ser un número");
    }

    if (cantidad <= 0) {
        throw new Error("La cantidad debe ser mayor que 0");
    }
}

function venderSeguro(precio, cantidad) {
    try {
        validarCantidad(cantidad);

        console.log(`Venta OK: ${formatearPesos(calcularTotal(precio, cantidad))}`);

    } catch (error) {
        console.log(`Venta rechazada: ${error.message}`);
    }
}

const producto = {nombre: "Lapiz HB", precio:1200};

const campo = "precio";
producto[campo]; // 1200

producto.precio = 1500; // modifica
producto.color = "azul"; // agrega

const lapiz = {
    nombre: "Lapiz",
    describir() {
        return `soy ${this.nombre}`;
    }
};
lapiz.describir(); // "soy lapiz"

for (const clave in producto) {
    console.log(clave, producto[clave]);
}


venderSeguro(10000, 12);
venderSeguro(10000, 3);
venderSeguro(10000, 0);
venderSeguro(10000, "12");