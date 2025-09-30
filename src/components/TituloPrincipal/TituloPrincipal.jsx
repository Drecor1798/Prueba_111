import React from 'react'

const TituloPrincipal = ({saludo, producto}) => {
    // const {saludo} = props

    console.log(producto)
  return (
    // <div>TituloPrincipal</div>
    // <h1>{props.saludo}</h1>
    // <h1>{saludo}</h1>
    <h1>{saludo}</h1>
  )
}

export default TituloPrincipal