//import React from 'react'

import Header from "./componets/Header/Header"
import Navbar from "./componets/Navbar/Navbar"
import Footer from "./componets/Footer/Footer"
import { Routes } from "react-router-dom"
import { Route} from "react-router-dom"


import Home from "./pages/Home"
import Contact from "./pages/Contact"
import Products from "./pages/Products"

import Male from "./pages/Male"
import Female from "./pages/Female"

const App = () => {
  return (
    <>
      <Header/>
      <Navbar/>

      <Routes>

    <Route path ='/'element= {<Home/>}/>
    <Route path ='/contact' element= {<Contact/>}/>
    <Route path ='/products' element= {<Products/>}/>
    <Route path ='/products/Male' element= {<Male/>}/>
    <Route path ='/products/Female' element= {<Female/>}/>

      </Routes>


      <Footer/>


      

    </>
  )
}

export default App
