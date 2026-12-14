const cantidad = 12;
let porcentaje;
const tipo = "mayorista";

let stock = 50;
const ventaDiaria = 8;
let totalVendido = 0;

for (let dia = 1; dia <= 7; dia++) {
    if (stock < ventaDiaria) {
        console.log(`Día ${dia}: Stock insuficiente (${stock}). ¡Hay que reabastecer!`);
        break;
    } else {
        stock -= ventaDiaria;
        totalVendido += ventaDiaria;

        console.log(`Día ${dia}: Se vendieron ${ventaDiaria}, quedan ${stock}`);
    }
}

console.log(`Total vendido: ${totalVendido}`);

if (cantidad >= 10) {
    porcentaje = 15;
} else if (cantidad >= 5) {
    porcentaje = 10;
} else {
    porcentaje = 0;
}

console.log(`Cantidad: ${cantidad} | Descuento: ${porcentaje}% | Compra ${tipo}`);
function calcularSubtotal(precio, cantidad) {
    return precio * cantidad;
}

calcularSubtotal(8500, 3);

const formatearPesos = (valor) => `$${valor}`;

try {
    throw new Error("Algo salio mal");

} catch (error) {
    console.log(error.message); // Algo salio mal
}

