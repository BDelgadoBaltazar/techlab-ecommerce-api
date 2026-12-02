//Inicializacion y configuracion de la conexion con Firebase Cloud Firestore
//Utilizo las credenciales almacenadas de forma segura en las variables de entorno (.env)

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

//Objeto de configuracion cargado desde process.env
const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID
};

//Inicializo la instancia de Firebase
const app = initializeApp(firebaseConfig);

//Inicializo y exporto la instancia de Cloud Firestore
export const db = getFirestore(app);