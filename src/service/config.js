// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC2SK-qaLsNVpuYbagUxZg_DBZPOflBHSo",
  authDomain: "final-81705-82244.firebaseapp.com",
  projectId: "final-81705-82244",
  storageBucket: "final-81705-82244.firebasestorage.app",
  messagingSenderId: "962681688009",
  appId: "1:962681688009:web:25525aa7c4a0894f856218"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)

const misProductos = [
    {id: "1", nombre: "Yerba", precio: 500, img:"../public/img/1.png", idCat: "almacen", stock: 10},
    {id: "2", nombre: "Fideos", precio: 300, img:"../public/img/2.png", idCat: "almacen", stock: 20},
    {id: "3", nombre: "Arroz", precio: 200, img:"../public/img/3.png", idCat: "lacteos", stock: 15},
    {id: "4", nombre: "Aceite", precio: 600, img:"../public/img/4.png", idCat: "lacteos", stock: 12},
];


import { collection, doc, writeBatch } from "firebase/firestore"; 

const subirProductos = async () => {
  const batch = writeBatch(db); // Crear un batch
  const productosRef = collection(db, "productos"); // Referencia a la colección

  // Recorre el array de productos
  misProductos.forEach((producto) => {
    const nuevoDoc = doc(productosRef); // Crea un nuevo documento con un ID automático
    batch.set(nuevoDoc, producto); // Agrega la operación de escritura al batch
  });

  // Ejecuta el batch
  try {
    await batch.commit();
    console.log("Productos subidos exitosamente");
  } catch (error) {
    console.error("Error subiendo productos: ", error);
  }
};

subirProductos()
