//Controlador encargado de gestionar las peticiones HTTP del catalogo de productos y devolver respuestas estandarizadas con sus codigos de estado

import {
    listarProductosService,
    obtenerProductoPorIdService,
    crearProductoService,
    eliminarProductoService
} from '../services/products.service.js';

//Devuelvo todos los productos registrados (GET /api/products)
export const obtenerTodosLosProductos = async (req, res) => {
    try {
        const productos = await listarProductosService();
        return res.status(200).json(productos);
    } catch (error) {
        return res.status(500).json({
            error: '500 Internal Server Error',
            mensaje: 'Error al obtener los productos desde la base de datos',
            detalle: error.message
        });
    }
};

//Devuelvo un producto por su ID (GET /api/products/:id)
export const obtenerProductoPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const producto = await obtenerProductoPorIdService(id);

        if(!producto){
            return res.status(404).json({
                error: '404 Not Found',
                mensaje: `No se encontro ningun producto con el id ${id}`
            });
        }

        return res.status(200).json(producto);
    } catch (error) {
        return res.status(500).json({
            error: '500 Internal Server Error',
            mensaje: 'Error al consultar el producto en la base de datos',
            detalle: error.message
        });
    }
};

//Creo un nuevo producto con los datos enviados en req.body (POST /api/products/create)
export const crearProducto = async (req, res) => {
    try {
        const { nombre, precio, categoria, stock } = req.body || {};

        //Validacion de campos obligatorios (400 Bad Request)
        if(!nombre || precio === undefined || isNaN(Number(precio))) {
            return res.status(400).json({
                error: '400 Bad Request',
                mensaje: 'Los campos "nombre" (texto) y "precio" (numerico) son obligatorios'
            });
        }

        const productoCreado = await crearProductoService({
            nombre,
            precio,
            categoria,
            stock
        });

        return res.status(201).json({
            mensaje: 'Producto creado exitosamente',
            producto: productoCreado
        });
    } catch (error) {
        return res.status(500).json({
            error: '500 Internal Server Error',
            mensaje: 'Error al guardar el producto en la base de datos',
            detalle: error.message
        });
    }
};

//Elimino un producto segun su ID (DELETE /api/products/:id)
export const eliminarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const eliminado = await eliminarProductoService(id);

        if(!eliminado){
            return res.status(404).json({
                error: '404 Not Found',
                mensaje: `No se pudo eliminar: no existe un producto con el id ${id}`
            });
        }

        return res.status(200).json({
            mensaje: `Producto con id ${id} eliminado correctamente`
        });
    } catch (error) {
        return res.status(500).json({
            error: '500 Internal Server Error',
            mensaje: 'Error al eliminar el producto de la base de datos',
            detalle: error.message
        });
    }
};