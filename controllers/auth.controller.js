//Controlador encargado de gestionar las peticiones HTTP de autenticacion

import { autenticarUsuario } from '../services/auth.service.js';

//Proceso la solicitud de inicio de sesion (POST /auth/login)
//Devuelvo el token JWT (200) o los errores correspondientes (400 / 401 / 500)

export const login = (req, res) => {
    try {
        const { email, password } = req.body || {};

        //Valido los datos de entrada (400 Bad Request)
        if(!email || !password){
            return res.status(400).json({
                error: '404 Bad Request',
                mensaje: 'Debes proporcionar email y password en formato JSON'
            });
        }

        const token = autenticarUsuario(email, password);

        //Validacion de credenciales (401 Unauthorized)
        if(!token){
            return res.status(401).json({
                error: '401 Unauthorized',
                mensaje: 'Credenciales invalidas'
            });
        }

        return res.status(200).json({
            mensaje: 'Inicio de sesion exitoso',
            token
        });
    } catch (error) {
        return res.status(500).json({
            error: '500 Internal Server Error',
            mensaje: 'Error interno al procesar la autenticacion',
            detalle: error.message
        });
    }
};