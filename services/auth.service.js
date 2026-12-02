//Aca va la logica de negocio para la autenticacion de usuarios y generacion de tokens JWT.

import jwt from 'jsonwebtoken';

//Usuario autorizado para operar el catalogo
const usuarioAdmin = {
    id: 1,
    email: 'admin@techlab.com',
    password: '123456',
    rol: 'admin'
};

//Valido las credenciales recibidas y genero un token JWT firmado si son correctas
//Paso como parametros el email y su password
//Retorno un token JWT firmado o null si las credenciales no coinciden
export const autenticarUsuario = (email, password) => {
    if(email !== usuarioAdmin.email || password !== usuarioAdmin.password) {
        return null;
    }

    const payload = {
        id: usuarioAdmin.id,
        email: usuarioAdmin.email,
        rol: usuarioAdmin.rol
    };

    //Firmo el token utilizando la clave secreta definida en el archivo .env
    const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
        expiresIn: '1h'
    });

    return token;
}