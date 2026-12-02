//Punto de entrada principal de la API RESTful

//Carga inmediata de variables de entorno desde el archivo .env
import 'dotenv/config';

//Importo las dependencias principales
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

//Importo los modulos de rutas
import authRoutes from './routes/auth.routes.js';
import productsRoutes from './routes/products.routes.js';

//Inicializo la aplicacion Express
const app = express();

//Defino el puerto leyendo la variable de entorno (3000 por defecto)
const PORT = process.env.PORT || 3000;

//Middlewares globales
//Habilito CORS para permitir peticiones desde apps frontend externas sin bloqueos de seguridad del navegador
app.use(cors());

//Habilito body-parser para interpretar y transformar automaticamente los cuerpos (body) de las peticiones entrantes en formato JSON hacia el objeto req.body
app.use(bodyParser.json());

//Rutas base y verificacion de estado
//Ruta raiz de bienvenida asi verifico que la API esta operativa
app.get('/', (req, res) => {
    res.status(200).json({
        estado: 'En linea',
        aplicacion: 'TechLab E-Commerce API',
        version: '1.0.0'
    });
});

//Rutas de la API

//Conecto las rutas de autenticacion con /auth
app.use('/auth', authRoutes);

//Conecto las rutas de productos con /api/products
app.use('/api/products', productsRoutes);

//Manejo de errores y rutas desconocidas
//Middleware 404 (Not Found)
//Intercepta cualquier peticion cuya URL o metodo HTTP no coincida con las rutas definidas en el proyecto y devuelve una respuesta JSON estandarizada
app.use((req, res) => {
    res.status(404).json({
        error: '404 Not Found',
        mensaje: `La ruta solicitada (${req.method} ${req.originalUrl}) no existe en el servidor`
    });
});

//Inicializo el servidor
if(process.env.NODE_ENV !== 'production'){
    app.listen(PORT, () => {
        console.log(`Servidor de TechLab corriendo en http://localhost:${PORT}`);
    });
}

export default app;