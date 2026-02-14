import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './Conponents/HomePage'
import SignUp from './Conponents/SignUp'

import UseParams from './Conponents/UseParams'
import ProductDetails from './ProductDetails'
import UpdateProduct from './Conponents/UpdateProduct'
import AddProducts from '../AddProducts'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />}>
            <Route path="signup" element={<SignUp />} />
            <Route path="product" element={<UseParams />} />
            <Route path="productDetails/:id" element={<ProductDetails />} />
            <Route path="UpdateProduct/:id" element={<UpdateProduct />} />
            <Route path="addProducts" element={<AddProducts/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
