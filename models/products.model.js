//Capa de acceso a datos (Model) para la coleccion 'productos' en Cloud Firestore
//Encapsulo todas las consultas y operaciones directas contra la base de datos remota

import {
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    deleteDoc
} from 'firebase/firestore';

import { db } from '../config/firebase.config.js';

//Referencia a la coleccion 'productos' en Firestore
const productosCollection = collection(db, 'productos');

//Obtengo todos los documentos de la coleccion 'productos'
export const obtenerTodosDeFirestore = async () => {
    const snapshot = await getDocs(productosCollection);
    return snapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data()
    }));
};

//Busco un documento especifico en Firestore por su ID
//Objeto del producto si existe, o null en caso contrario
export const obtenerPorIdDeFirestore = async (id) => {
    const docRef = doc(db, 'productos', id);
    const docSnap = await getDoc(docRef);

    if(!docSnap.exists()){
        return null;
    }

    return {
        id: docSnap.id,
        ...docSnap.data()
    };
};

//Inserto un nuevo documento en la coleccion 'productos'
export const guardarEnFirestore = async (datosProducto) => {
    const docRef = await addDoc(productosCollection, datosProducto);
    return {
        id: docRef.id,
        ...datosProducto
    };
};

//Elimino un documento de la coleccion 'productos' tras verificar su existencia
//True si existia y fue eliminado, false si no se encontro
export const eliminarDeFirestore = async (id) => {
    const docRef = doc(db, 'productos', id);
    const docSnap = await getDoc(docRef);

    if(!docSnap.exists()){
        return false;
    }

    await deleteDoc(docRef);
    return true;
}