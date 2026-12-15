class Producto {
    constructor(codigo, nombre, precio, stock) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    describir() {
        return `${this.codigo} | ${this.nombre} | $${this.precio} | ${this.stock} uds`;
    }

    estaDisponible() {
      return this.stock > 0;
    }

    vender(cantidad) {
      if (cantidad > this.stock) {
         throw new Error(`stock insuficiente de ${this.nombre}: hay ${this.stock}`);
      }

      this.stock -= cantidad;

      return this.stock;
    }

}

 const cuaderno = new Producto("P-001", "Cuaderno argollado", 8500, 12);
    
 const lapiz = new Producto("P-002", "Lapiz HB",1200, 40);

 const colores = new Producto("P-004", "Colores x12", 14500, 0);


 console.log(cuaderno.describir());

 console.log(colores.describir());

 console.log(cuaderno.vender(2));

 console.log(lapiz.stock);

 try {
   colores.vender(1);
 } catch (error) {
   console.log(`Error: ${error.menssage}`);
 }

 const catalogo = [cuaderno, lapiz, colores];

 console.log(
   catalogo
   .filter(producto => producto.estaDisponible())
   .map(producto => producto.nombre)
 );

 
