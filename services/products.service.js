//Aca va la logica de negocio intermedia para la gestion de productos
//Comunica los controladores con la capa de acceso a datos (Models / Firestore).

import {
    obtenerTodosDeFirestore,
    obtenerPorIdDeFirestore,
    guardarEnFirestore,
    eliminarDeFirestore
} from '../models/products.model.js';

//Obtengo el listado completo de productos
export const listarProductosService = async () => {
    return await obtenerTodosDeFirestore();
}

//Busco un producto especifico por su ID
//null si no existe
export const obtenerProductoPorIdService = async (id) => {
    return await obtenerPorIdDeFirestore();
}

//Creo un nuevo producto aplicando validaciones o formato de negocio
//Objeto con nombre, precio, categoria, stock, etc
export const crearProductoService = async (datosProducto) => {
    const nuevoProducto = {
        nombre: datosProducto.nombre,
        precio: Number(datosProducto.precio),
        categoria: datosProducto.categoria || 'General',
        stock: datosProducto.stock !== undefined ? Number(datosProducto.stock) : 0,
        creadoEn: new Date().toISOString()
    };

    return await guardarEnFirestore(nuevoProducto);
}

//Elimino un producto por su ID
//true si se elimino, false si el ID no existe
export const eliminarProductoService = async (id) => {
    return await eliminarDeFirestore(id);
}