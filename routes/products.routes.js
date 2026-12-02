//Aca defino los endpoints RESTful para gestionar el catalogo de productos

import { Router } from 'express';

//Importo los controladores de productos
import{
    obtenerTodosLosProductos,
    obtenerProductoPorId,
    crearProducto,
    eliminarProducto
} from '../controllers/products.controller.js';

import { verificarToken } from '../middlewares/auth.middleware.js';

//Importo el middleware de autenticacion JWT

//Inicializo el enrutador de Express
const router = Router();

//Aplico el middleware de autenticacion a todas las rutas
router.use(verificarToken);

//Defino las rutas de productos
//Listado completo de productos almacenados en Firestore
//GET /api/products
router.get('/', obtenerTodosLosProductos);

//Detalle de un producto especifico mediante su ID unico
//GET /api/products/:id
router.get('/:id', obtenerProductoPorId);

//Recibo los datos de un nuevo producto en req.body y lo registra en Firestore
//POST /api/products/create
router.post('/create', crearProducto);

//Elimino un producto existente en Firestore segun el ID proporcionado
//DELETE /api/products/:id
router.delete('/:id', eliminarProducto);

export default router;