
// PASO 1. Datos de partida

const inventario = [
  { codigo: "P-001", nombre: "Cuaderno argollado", categoria: "cuadernos", precio: 8500, stock: 12 },
  { codigo: "P-002", nombre: "Lápiz HB", categoria: "escritura", precio: 1200, stock: 40 },
  { codigo: "P-003", nombre: "Borrador de nata", categoria: "escritura", precio: 800, stock: 3 },
  { codigo: "P-004", nombre: "Colores x12", categoria: "arte", precio: 14500, stock: 0 },
  { codigo: "P-005", nombre: "Regla 30 cm", categoria: "geometria", precio: 2500, stock: 7 },
  { codigo: "P-006", nombre: "Block iris", categoria: "arte", precio: 6000, stock: 4 }
];


// PASO 2. Listar productos

for (let i = 0; i < inventario.length; i++) {
  const producto = inventario[i];

  console.log(
    `${i + 1}. ${producto.codigo} | ${producto.nombre} | $${producto.precio} | ${producto.stock} uds`
  );
}


// PASO 3. Acumulador: total de unidades

let totalUnidades = 0;

for (const producto of inventario) {
  totalUnidades += producto.stock;
}

console.log("Total de unidades:", totalUnidades);


// PASO 4. Encontrar el producto más caro

let masCaro = inventario[0];

for (let i = 1; i < inventario.length; i++) {
  const producto = inventario[i];

  if (producto.precio > masCaro.precio) {
    masCaro = producto;
  }
}

console.log(`Más caro: ${masCaro.nombre} ($${masCaro.precio})`);


// PASO 5. Búsqueda manual por código

function buscarPorCodigo(inventario, codigo) {
  for (const producto of inventario) {
    if (producto.codigo === codigo) {
      return producto;
    }
  }

  return null;
}


// PASO 6. Filtrado manual: productos agotados

function obtenerAgotados(inventario) {
  const agotados = [];

  for (const producto of inventario) {
    if (producto.stock === 0) {
      agotados.push(producto.nombre);
    }
  }

  return agotados;
}

inventario.forEach((producto) => console.log(producto.nombre));

inventario.filter((p) => p.stock > 0).map ((p) => p.nombre);


// PASO 7. Resultados finales

console.log(buscarPorCodigo(inventario, "P-005").nombre);
console.log(buscarPorCodigo(inventario, "P-999"));
console.log(obtenerAgotados(inventario));
