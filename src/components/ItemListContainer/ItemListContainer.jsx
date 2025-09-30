import { useState, useEffect } from "react"
// import { getProductos, getProductosPorCategoria } from "../../Asymocks"
import { db } from "../../service/config"
import { collection, getDocs, query, where } from "firebase/firestore"
import ItemList from "../ItemList/ItemList"
import { useParams } from "react-router-dom"

const ItemListContainer = () => {
    const [productos, setProductos] = useState([])

    const {idCategoria} = useParams()

    useEffect(() => {
      const misProductos = idCategoria ? query(collection(db, "productos"), where("idCat", "==", idCategoria)) : collection(db,"productos");
      getDocs(misProductos)
        .then(res =>{
          const nuevosProductos = res.docs.map(doc => {
            const data = doc.data()
            return {id: doc.id, ... data}
          })
          setProductos(nuevosProductos)
        })
        .catch(error => console.log(error))
    },[idCategoria])

    // useEffect(() => {

    //   const funcioproductos = idCategoria ? getProductosPorCategoria : getProductos;
    //   funcioproductos(idCategoria)
    //     .then(res => setProductos(res))
    // },[idCategoria])
  return (
    <>
        <h2 style={{textAlign:"center"}}>Mis productos</h2>
        <ItemList productos={productos}/>
    </>
  )
}

export default ItemListContainer