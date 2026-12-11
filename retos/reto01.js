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



console.log(`producto: ${nombre}`);
console.log(`precio: ${precio}`);
console.log(`stock: ${stock}`);
console.log(`disponible: ${disponible}`);
console.log(`cantidad: ${cantidad}`);
console.log(`es clientefrecuente: ${esClienteFrecuente}`);
console.log(`envio gratis: ${envioGratis}`);
console.log(`"5" + 3 -> ${"5" + 3}`);
console.log("8500" === 8500);
