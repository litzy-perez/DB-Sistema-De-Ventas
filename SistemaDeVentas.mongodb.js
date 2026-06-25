use("sistema_ventas_productos");

// =======================
// CREACIÓN DE COLECCIONES
// =======================

db.createCollection("Ventas");
db.createCollection("detalles_ventas");
db.createCollection("clientes");
db.createCollection("usuarios");
db.createCollection("Productos");
db.createCollection("roles");
db.createCollection("categorias");
db.createCollection("descuentos");
db.createCollection("marcas");

//VALIDACIONES CON $jsonSchema

//Productos
db.runCommand({
  collMod: "Productos",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "id_producto",
        "nombre",
        "precio",
        "activo"
      ],
      properties: {
        id_producto: {
          bsonType: "int",
          description: "Debe ser un entero"
        },
        nombre: {
          bsonType: "string",
          description: "Debe ser texto"
        },
        precio: {
          bsonType: ["double", "int"],
          minimum: 0
        },
        activo: {
          bsonType: "bool"
        }
      }
    }
  }
});

//Clientes
db.runCommand({
  collMod: "clientes",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "id_cliente",
        "nombre",
        "correo",
        "activo"
      ],
      properties: {
        id_cliente: {
          bsonType: "int"
        },
        nombre: {
          bsonType: "string"
        },
        correo: {
          bsonType: "string"
        },
        activo: {
          bsonType: "bool"
        }
      }
    }
  }
});

//Ventas
db.runCommand({
  collMod: "Ventas",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "id_venta",
        "id_cliente",
        "id_usuario",
        "total"
      ],
      properties: {
        id_venta: {
          bsonType: "int"
        },
        id_cliente: {
          bsonType: "int"
        },
        id_usuario: {
          bsonType: "int"
        },
        total: {
          bsonType: ["double", "int"],
          minimum: 0
        }
      }
    }
  }
});


// =======================
// ROLES
// =======================

db.roles.insertMany([
{
    id_rol: 1,
    nombre_rol: "Administrador",
    activo: true
},
{
    id_rol: 2,
    nombre_rol: "Vendedor",
    activo: true
}
]);

// =======================
// USUARIOS
// =======================

db.usuarios.insertMany([
{
    id_usuario: 1,
    id_rol: 1,
    nombre_usuario: "admin",
    activo: true
},
{
    id_usuario: 2,
    id_rol: 2,
    nombre_usuario: "vendedor1",
    activo: true
}
]);

// =======================
// CLIENTES
// =======================

db.clientes.insertMany([
{
    id_cliente: 1,
    dui: "12345678-9",
    nombre: "Juan Manuel",
    apellido: "Pérez Funes",
    telefono: "555-1234",
    ncr: "NCR123456",
    nit: "12345678901234",
    tipo_cliente: "Regular",
    direccion: "Calle Poniente #123",
    correo: "juan.perez@example.com",
    eliminado: false,
    activo: true
},
{
    id_cliente: 2,
    dui: "98765432-1",
    nombre: "María",
    apellido: "González",
    telefono: "555-5678",
    ncr: "NCR654321",
    nit: "43210987654321",
    tipo_cliente: "Frecuente",
    direccion: "Colonia Escalón",
    correo: "maria@gmail.com",
    eliminado: false,
    activo: true
}
]);

// =======================
// CATEGORÍAS
// =======================

db.categorias.insertMany([
{
    id_categoria: 1,
    nombre: "Categoría A",
    descripcion: "Categoría de productos A",
    activo: true
},
{
    id_categoria: 2,
    nombre: "Categoría B",
    descripcion: "Categoría de productos B",
    activo: true
}
]);

// =======================
// MARCAS
// =======================

db.marcas.insertMany([
{
    id_marca: 1,
    nombre_marca: "Marca A",
    activo: true
},
{
    id_marca: 2,
    nombre_marca: "Marca B",
    activo: true
}
]);

// =======================
// DESCUENTOS
// =======================

db.descuentos.insertMany([
{
    id_descuento: 1,
    nombre: "Descuento A",
    porcentaje: 10,
    descripcion: "Descuento del 10%",
    fecha_inicio: new Date("2026-01-01"),
    fecha_fin: new Date("2026-01-31"),
    activo: true
},
{
    id_descuento: 2,
    nombre: "Descuento B",
    porcentaje: 15,
    descripcion: "Descuento del 15%",
    fecha_inicio: new Date("2026-02-01"),
    fecha_fin: new Date("2026-02-28"),
    activo: true
}
]);

// =======================
// PRODUCTOS
// =======================

db.Productos.insertMany([
{
    id_producto: 1,
    id_categoria: 1,
    id_marca: 1,
    id_descuento: 1,
    nombre: "Producto A",
    descripcion: "Descripción del Producto A",
    fecha_ingreso: new Date("2025-12-01"),
    fecha_salida: new Date("2026-12-01"),
    precio: 75,
    total: 30,
    subtotal: 60,
    activo: true
},
{
    id_producto: 2,
    id_categoria: 1,
    id_marca: 2,
    id_descuento: 1,
    nombre: "Producto B",
    descripcion: "Descripción del Producto B",
    fecha_ingreso: new Date("2025-12-01"),
    fecha_salida: new Date("2026-12-01"),
    precio: 100,
    total: 20,
    subtotal: 200,
    activo: true
},
{
    id_producto: 3,
    id_categoria: 2,
    id_marca: 1,
    id_descuento: 2,
    nombre: "Producto C",
    descripcion: "Descripción del Producto C",
    fecha_ingreso: new Date("2025-12-01"),
    fecha_salida: new Date("2026-12-01"),
    precio: 50,
    total: 50,
    subtotal: 250,
    activo: true
},
{
    id_producto: 4,
    id_categoria: 2,
    id_marca: 2,
    id_descuento: 2,
    nombre: "Producto D",
    descripcion: "Descripción del Producto D",
    fecha_ingreso: new Date("2025-12-01"),
    fecha_salida: new Date("2026-12-01"),
    precio: 150,
    total: 10,
    subtotal: 150,
    activo: true
}
]);

// =======================
// VENTAS
// =======================

db.Ventas.insertMany([
{
    id_venta: 1,
    fecha: new Date("2026-01-15"),
    id_cliente: 1,
    id_usuario: 1,
    total: 150,
    activo: true
},
{
    id_venta: 2,
    fecha: new Date("2026-01-20"),
    id_cliente: 2,
    id_usuario: 2,
    total: 250,
    activo: true
}
]);

// =======================
// DETALLE DE VENTAS
// =======================

db.detalles_ventas.insertMany([
{
    id_detalle: 1,
    id_venta: 1,
    id_producto: 1,
    cantidad: 2,
    descuento: 0,
    precio: 75,
    subtotal: 150,
    estado_compra: "pendiente"
},
{
    id_detalle: 2,
    id_venta: 2,
    id_producto: 2,
    cantidad: 1,
    descuento: 10,
    precio: 100,
    subtotal: 90,
    estado_compra: "completada"
},
{
    id_detalle: 3,
    id_venta: 2,
    id_producto: 4,
    cantidad: 1,
    descuento: 0,
    precio: 150,
    subtotal: 150,
    estado_compra: "completada"
}
]);

//INDICES

// Buscar productos por nombre
db.Productos.createIndex({nombre:1})

// Ordenar o filtrar por precio
db.Productos.createIndex({precio:1})

// Correo único por cliente
db.clientes.createIndex(
    {correo:1},
    {unique:true}
)

// Buscar ventas por cliente
db.Ventas.createIndex({id_cliente:1})

// Buscar detalles por producto
db.detalles_ventas.createIndex({id_producto:1})

//MOSTRAR INDICE
db.Productos.getIndexes()

db.clientes.getIndexes()

db.Ventas.getIndexes()

db.detalles_ventas.getIndexes()