import { Link } from 'react-router-dom'
import { CarritoContext } from '../../context/CarritoContext'
import { useContext } from 'react'

const CartWidget = () => {
  const {cantidadTotal} = useContext(CarritoContext)
  return (
    <div>
      <Link to="/Cart">
      {
        cantidadTotal>0 && <strong>{cantidadTotal}</strong>
      }
      </Link>
      
    </div>
  )
}

export default CartWidget