//import React from 'react'
import { Link } from "react-router-dom"
import './Navbar.css'
const Navbar = () => {
  return (
    <nav className="navbar">
        <Link to = '/'>home</Link>
        <Link to = '/contact'>contact</Link>
        <Link to = '/products'>products</Link>

    </nav>
  )
}

export default Navbar
