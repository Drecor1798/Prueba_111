const misProductos = [
    {id: "1", nombre: "Yerba", precio: 500, img:"../public/img/1.png", idCat: "almacen", stock: 10},
    {id: "2", nombre: "Fideos", precio: 300, img:"../public/img/2.png", idCat: "almacen", stock: 20},
    {id: "3", nombre: "Arroz", precio: 200, img:"../public/img/3.png", idCat: "lacteos", stock: 15},
    {id: "4", nombre: "Aceite", precio: 600, img:"../public/img/4.png", idCat: "lacteos", stock: 12},
];

export const getProductos = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(misProductos)
        })
    },100)
}

export const getUnProducto = (id) => {
    return new Promise(resolve => {
        setTimeout(() => {
            const producto = misProductos.find(item => item.id === id)
            resolve(producto)
        },100)
    })
}

export const getProductosPorCategoria = (idCategoria) => {
    return new Promise(Resolve => {
        setTimeout(() =>{
            const productosCategoria = misProductos.filter(item => item.idCat === idCategoria)
            Resolve(productosCategoria)
        },100)
    })
}  

/////////////////////////////////////

