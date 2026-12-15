const inventario = [
  { codigo: "P-001", nombre: "Cuaderno argollado", categoria: "cuadernos", precio: 8500, stock: 12 },
  { codigo: "P-002", nombre: "Lápiz HB", categoria: "escritura", precio: 1200, stock: 40 },
  { codigo: "P-003", nombre: "Borrador de nata", categoria: "escritura", precio: 800, stock: 3 },
  { codigo: "P-004", nombre: "Colores x12", categoria: "arte", precio: 14500, stock: 0 },
  { codigo: "P-005", nombre: "Regla 30 cm", categoria: "geometria", precio: 2500, stock: 7 },
  { codigo: "P-006", nombre: "Block iris", categoria: "arte", precio: 6000, stock: 4 }
];

inventario

.filter((producto) => producto.stock < 5)
.forEach((producto) =>  {
  console.log (`Reabastecer: ${producto.nombre} (${producto.stock})`);
});

const productosArte = inventario
.filter((producto) => producto.categoria === "arte")
.map((producto) => producto.nombre);

console.log(productosArte)

const productoEncontrado = inventario.find((
  producto) => producto.codigo === "P-004") ;

  console.log(productoEncontrado.nombre);

  const hayAgotados = inventario.some((producto) => producto.stock === 0);

  console.log(hayAgotados);

  const  totalUnidades = inventario.reduce((acum, producto) => {
    return acum + producto.stock;
  }, 0);

  console.log("total de unidades:", totalUnidades);

  const valorInventario = inventario.reduce((acum, producto) => {
    return acum + (producto.precio * producto.stock);
  },  0);

  console.log("Valor del inventario: $" + valorInventario);

  const nombresOrdenados = [...inventario]
  .sort((a, b) => a.precio - b.precio)
  .map((producto) => producto.nombre)
  .join("<");

  console.log(nombresOrdenados);
