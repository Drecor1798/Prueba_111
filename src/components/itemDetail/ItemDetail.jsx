import React from 'react';
import ItemCount from '../ItemCount/ItemCount';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import { CarritoContext } from '../../context/CarritoContext';
import { useContext } from 'react';

const ItemDetail = ({ id, nombre, precio, img, stock }) => {

  //Creamos un estado local con la cantidad de productos agregados
  const[agregarCantidad, setAgregarCantidad] = useState(0)

  const {agregarAlCarrito} = useContext(CarritoContext)

  const manejadorCantidad = (cantidad) => {
    setAgregarCantidad(cantidad);
    // console.log("Productos agregados: " + cantidad)
    const item = {id,nombre,precio}
    agregarAlCarrito(item,cantidad)
  }
  return (
    <div>
      <h2>Nombre: {nombre}</h2>
      <h3>Precio: {precio}</h3>
      <h3>ID: {id}</h3>
      <img src={img} alt={nombre} />
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Odit reiciendis illum, consequuntur vero itaque dolores cupiditate suscipit quidem sed dolor. Doloremque quos
        dolorum voluptas suscipit nemo tempora veniam fugiat rerum.
      </p>

      {
        agregarCantidad > 0 ? (<Link to="/cart">Terminar Compra</Link>) : (<ItemCount inicial={1} stock={stock} funcionAgregar={manejadorCantidad}/>)
      }
    </div>
  );
};

export default ItemDetail;