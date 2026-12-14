const nombre = "cuaderno argollado";
const precio = 8500;
let stock = 12;
const disponible = true;


typeof nombre
typeof precio
typeof stock
typeof disponible

const cantidad = 3;
const subtotal= precio * cantidad;
const iva=Math.round(subtotal * 0.19);
const total = subtotal + iva;

const esClienteFrecuente = true;

const envioGratis = true;

if (cantidad >= 10) {
    console.log("Mayorista");
} else if (cantidad >= 5) {
    console.log("Mediana");
} else {
    console.log("Detal");
}

const tipo = cantidad >= 10 ? "mayorista" : "al detal";

for (let dia = 1; dia <= 7; dia++) {
    console.log(`Dia ${dia}`);
}


console.log(`producto: ${nombre}`);
console.log(`precio: ${precio}`);
console.log(`stock: ${stock}`);
console.log(`disponible: ${disponible}`);
console.log(`cantidad: ${cantidad}`);
console.log(`es clientefrecuente: ${esClienteFrecuente}`);
console.log(`envio gratis: ${envioGratis}`);
console.log(`"5" + 3 -> ${"5" + 3}`);
console.log("8500" === 8500);
