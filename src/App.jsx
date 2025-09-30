// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import { useState } from 'react'
// import './App.css'

import Boton from "./components/button/boton"
import "./App.css"
import "bootstrap";
import TituloPrincipal from "./components/TituloPrincipal/tituloPrincipal";
import ItemCount from "./components/ItemCount/ItemCount";
import NavBar from "./components/Navar/NavBar";
import ItemListContainer from "./components/ItemListContainer/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer/ItemDetailContainer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CarritoProvider } from "./context/CarritoContext";
import Cart from "./components/cart/Cart";

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// function App() {
  // const numero = 10+5;

  // const usuario = {
  //   nombre : 'Juan',
  //   apellido : 'Peres', 
  // }

  // function formatearNombre(persona){
  //   return persona.nombre + ' ' + persona.apellido;
  // }

  // return (
  //   <>
  //   <h1>Expreciones y funciones</h1>
  //   <p>{numero}</p>
  //   <p>{formatearNombre(usuario)}</p>
  //   </>

  // )

  // const user = 'Jane Martin'
  // return(
  //   <>
  //   <section className='container'>
  //     <h1>Hello {user}</h1>
  //     <p style={{color: 'blue', fontSize: '20px'}}>This is jsx in action</p>
  //   </section>

  //   </>
  // )
  // const [user, setuser] = useState('Mary');

  // const handleClick = () =>{
  //   setuser('Alvert')
  // }
  // return(
    
  //   <>
  //   <section className='container'>
  //     <h1>Hello {user}</h1>
  //     <button onClick={handleClick}>Cambiar Nombre</button>

  //   </section>

  //   </>
  // )
//   const [count, setCount] = useState(0);

//   const handleClick = () =>{
//     setCount(count +1)
//   }
//   return(
    
//     <>
//     <section className='container'>
//       <h1>Contador {count}</h1>
//       <button onClick={handleClick}>+</button>

//     </section>

//     </>
//   )
// }

// export default App

// const celular = {
//   marca: "Samsung",
//   precio: 70000
// }


export const App = () => {

  // function saludo(){
  //     console.log("hola")
  // }
  // saludo()

  // let cantidad = 20
  // let colorfondo = {backgroundColor: "green"}

  return (
    // <>
    //   {/* <h1>Hola mundo</h1>
    //   <h2>soy un subtitulo</h2>
    //   <img src="" alt="" >
    //   <Boton></Boton>
    //   <hr/>
    //   <Boton/>
    //   <Boton/>
    //   <Boton/>
    //   <Boton/>
    //   <Boton/>
    //   <Boton/>
    //   <Boton/>
    //   <Boton/>
    //   <Boton/> */}
    // </>

    // <header>
    //   <nav>
    //     <li>a</li>
    //     <li>b</li>
    //     <li>c</li>
    //     <li>d</li>
    //   </nav>
    // </header>

    <>
    {/* <h1>Hola chicos, bienvenidos a la clase de hoy, somos {cantidad} alumnos</h1>
    <h2 style={colorfondo}>Hola soy un subtitulo</h2>

    <h3 style={{color: "blue"}}> Esta es la segunda clase</h3>
    <h4 className="colortitulo">Soy un h4</h4> */}

    {/* <Boton texto = "comprar"/>
    <Boton texto = "Eliminar"/> */}
    {/* <TituloPrincipal saludo="Hola comicion" producto = {celular}/> */}
    {/* <ItemCount stock={15}/>
    <ItemCount stock={20}/>
    <ItemCount stock={10}/> */}
    <BrowserRouter>
    <CarritoProvider>
    <NavBar/>
    <Routes>
      <Route path="/" element={<ItemListContainer/>}/>
      <Route path="/Categoria/:idCategoria" element={<ItemListContainer/>}/>
      <Route path="/item/:idItem" element={<ItemDetailContainer/>}/>
      <Route path="/Cart" element={<Cart/>}/>
    </Routes>
    </CarritoProvider>
    </BrowserRouter>
    </>

  )
}

export default App

