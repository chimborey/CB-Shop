import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Page/Home'
import Header from './Page/Header'
import Footer from './Page/Footer'
import { ToastContainer } from 'react-toastify'
import ProductDetail from './Page/ProductDetail'
import ProductList from './Components/ProductList'
import Cart from './Page/Cart'
import Contact from './Page/Contect'
const App = () => {
  return (
    <BrowserRouter>
    <ToastContainer />
    <Header />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/product/' element={<ProductList />}></Route>
        <Route path='/product/:id' element={<ProductDetail />}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App