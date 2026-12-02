//Middleware de seguridad para validar tokens JWT en rutas protegidas.
//Intercepto las peticiones entrantes, verifico la cabecera Authorization y con esto permito o deniego el paso hacia los controladores

import jwt from 'jsonwebtoken';

//Verifico la presencia y validez de un Bearer Token en la cabecera Authorization
//Devuelvo 401 (Unauthorized) si no se envio ningun token
//Devuelvo 403 (Forbidden) si el token fue alterado o ya expiro
export const verificarToken = (req, res, next) => {
    //Obtengo la cabecera 'Authorization' 
    const authHeader = req.headers['authorization'];

    //Extraigo el token separando por espacio
    const token = authHeader && authHeader.split(' ')[1];

    if(!token){
        return res.status(401).json({
            error: '401 Unauthorized',
            mensaje: 'Acceso denegado. No se proporciono un token de autenticacion'
        });
    }

    try {
        //Verifico la autenticidad y expiracion del token con clave secreta del .env
        const payloadDecodificado = jwt.verify(token, process.env.JWT_SECRET_KEY);

        //Adjunto los datos del usuario a la peticion para uso posterior si lo requiero
        req.usuario = payloadDecodificado;

        //Continuo hacia el siguiente middleware o controlador
        next();
    } catch(error) {
        return res.status(403).json({
            error: '403 Forbidden',
            mensaje: 'El token proporcionado es invalido o ya expiro'
        });
    }
};