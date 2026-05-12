//import React from 'react'
import { Link, Outlet } from 'react-router-dom'

import Male from './Male'
import Female from './Female'


const Products = () => {
  return (
    <div className='products'>
      <h2>aca</h2>

      <nav>
        <Link to = "male">Male</Link>
        <br />
        <Link to = "female">Female</Link>

      </nav>

      <hr />

      <Outlet/>
    </div>
  )
}

export default Products
