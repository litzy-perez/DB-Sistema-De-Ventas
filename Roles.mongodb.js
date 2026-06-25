// SEGURIDAD Y ROLES
use("admin")

db.createUser({
    user:"administrador",
    pwd:"12345",
    roles:[
        {
            role:"readWrite",
            db:"sistema_ventas_productos"
        }
    ]
})

db.createUser({
    user:"consulta",
    pwd:"12345",
    roles:[
        {
            role:"read",
            db:"sistema_ventas_productos"
        }
    ]
})