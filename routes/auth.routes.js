//Aca defino los endpoints para la autenticacion y emision de tokens JWT

import { Router } from 'express';

//Importo el controlador de autenticacion
import { login } from '../controllers/auth.controller.js';

//Inicializo el enrutador de Express
const router = Router();

//Defino rutas de autenticacion

//Valido las credenciales enviadas en el body (email y password) y devuelvo un JSON Web Token (Bearer Token) si son correctas.
router.post('/login', login);

export default router;