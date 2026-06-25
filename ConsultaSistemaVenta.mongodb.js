use("sistema_ventas_productos")

//Consultas básicas------------

// FILTROS SIMPLES =============================
//1
use("sistema_ventas_productos")
db.Ventas.find({id_cliente:1})

//2
use("sistema_ventas_productos")
db.clientes.find({tipo_cliente:"Regular"})

//3
use("sistema_ventas_productos")
db.Productos.find({activo:true})


// OPERADORES DE COMPARACIÓN =============================
//1
use("sistema_ventas_productos")
db.Productos.find({precio:{$gt:80}})

//2
use("sistema_ventas_productos")
db.Productos.find({precio:{$lt:100}})

//3
use("sistema_ventas_productos")
db.Productos.find({total:{$gte:20}})

// OPERADORES LÓGICOS =============================
//1
use("sistema_ventas_productos")
db.Productos.find({
    $and:[
        {activo:true},
        {precio:{$gt:50}}
    ]
})

//2
use("sistema_ventas_productos")
db.Productos.find({
    $or:[
        {precio:50},
        {precio:150}
    ]
})

//3
use("sistema_ventas_productos")
db.Productos.find({
    $nor:[
        {precio:50},
        {precio:100}
    ]
})

// PROYECCIÓN =============================

//1
use("sistema_ventas_productos")
db.Productos.find(
    {},
    {nombre:1,precio:1,_id:0}
)

//2
use("sistema_ventas_productos")
db.clientes.find(
    {},
    {nombre:1,correo:1,_id:0}
)

//3
use("sistema_ventas_productos")
db.Ventas.find(
    {},
    {fecha:1,total:1,_id:0}
)

// SORT =============================
//1
use("sistema_ventas_productos")
db.Productos.find().sort({precio:1})

//2
use("sistema_ventas_productos")
db.Productos.find().sort({precio:-1})

// LIMIT =============================
//1
use("sistema_ventas_productos")
db.Productos.find().limit(2)

//2
use("sistema_ventas_productos")
db.Productos.find().sort({precio:-1}).limit(3)


// OBJETOS EMBEBIDOS =============================
use("sistema_ventas_productos")
db.clientes.updateOne(
    {id_cliente:1},
    {
        $set:{
            contacto:{
                telefono:"555-1234",
                correo:"juan.perez@example.com"
            }
        }
    }
)

//1
use("sistema_ventas_productos")
db.clientes.find({"contacto.telefono":"555-1234"})

//2
use("sistema_ventas_productos")
db.clientes.find(
    {},
    {"contacto.correo":1,_id:0}
)

// ARREGLOS =============================
use("sistema_ventas_productos")
db.Productos.updateOne(
    {id_producto:1},
    {
        $set:{
            etiquetas:["oferta","nuevo","popular"]
        }
    }
)

//1
use("sistema_ventas_productos")
db.Productos.find({etiquetas:"nuevo"})

//2
use("sistema_ventas_productos")
db.Productos.find({
    etiquetas:{$in:["popular"]}
})

//Consultas de agregación-----------------------------------------------

//$match-----------------------
db.Productos.aggregate([
{$match:{activo:true}}
])

db.Productos.aggregate([
{$match:{precio:{$gt:80}}}
])

db.Productos.aggregate([
{$match:{precio:{$lt:100}}}
])

db.Productos.aggregate([
{$match:{total:{$gte:20}}}
])

db.clientes.aggregate([
{$match:{tipo_cliente:"Regular"}}
])

//$group--------------------------------------------------
db.Productos.aggregate([
{$group:{_id:null, totalProductos:{$sum:1}}}
])

db.Productos.aggregate([
{$group:{_id:null, precioPromedio:{$avg:"$precio"}}}
])

db.Productos.aggregate([
{$group:{_id:null, precioMaximo:{$max:"$precio"}}}
])

db.Productos.aggregate([
{$group:{_id:null, precioMinimo:{$min:"$precio"}}}
])

db.Productos.aggregate([
{$group:{_id:"$activo", cantidad:{$sum:1} }}
])

//$sort ---------------------------------------------------
db.Productos.aggregate([
{$sort:{precio:1}}
])

db.Productos.aggregate([
{$sort:{precio:-1}}
])

db.Productos.aggregate([
{$sort:{nombre:1}}
])

db.Productos.aggregate([
{$sort:{total:-1}}
])

db.Productos.aggregate([
{$sort:{fecha_ingreso:-1}}
])

//$limit-----------------------------------------------------
db.Productos.aggregate([
{$limit:2}
])

db.Productos.aggregate([
{$sort:{precio:-1}},
{$limit:1}
])

db.Productos.aggregate([
{$sort:{precio:1}},
{$limit:2}
])

db.Productos.aggregate([
{$limit:3}
])

db.Productos.aggregate([
{$limit:4}
])

//$lookup-------------------------------------------------
db.Ventas.aggregate([
{
    $lookup:{
        from:"clientes",
        localField:"id_cliente",
        foreignField:"id_cliente",
        as:"cliente"}
}
])

db.Ventas.aggregate([
{
    $lookup:{
        from:"usuarios",
        localField:"id_usuario",
        foreignField:"id_usuario",
        as:"usuario"}
}
])

db.detalles_ventas.aggregate([
{
    $lookup:{
        from:"Productos",
        localField:"id_producto",
        foreignField:"id_producto",
        as:"producto"}
}
])

db.detalles_ventas.aggregate([
{
    $lookup:{
        from:"Ventas",
        localField:"id_venta",
        foreignField:"id_venta",
        as:"venta"}
}
])

db.Productos.aggregate([
{
    $lookup:{
        from:"categorias",
        localField:"id_categoria",
        foreignField:"id_categoria",
        as:"categoria"
    }
}
])

//Pipelines combinados----------------------------------------------
db.Ventas.aggregate([
{
    $lookup:{
        from:"clientes",
        localField:"id_cliente",
        foreignField:"id_cliente",
        as:"cliente"}
},
{
    $lookup:{
        from:"usuarios",
        localField:"id_usuario",
        foreignField:"id_usuario",
        as:"usuario"}
}
])

db.Productos.aggregate([
{$match:{activo:true}},
{$sort:{precio:-1}}
])

db.Productos.aggregate([
{$match:{precio:{$gt:50}}},
{$sort:{precio:-1}},
{$limit:2}
])

db.Productos.aggregate([
{$match:{activo:true}},
{
    $group:{
    _id:"$activo",
    cantidad:{$sum:1}}
}
])

db.Productos.aggregate([
{$match:{activo:true}},
{$sort:{precio:-1}},
{$limit:3}
])

