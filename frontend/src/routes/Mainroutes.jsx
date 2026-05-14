import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Products from '../pages/Products'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Createproduct from "../pages/admin/Createproduct"
import Updateproduct from "../pages/admin/Updateproduct"

const Mainroutes = () => {
  return (
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/admin/create-product" element={<Createproduct />} />
    <Route path="/products/:id" element={<Updateproduct />} />
   </Routes>
  )
}

export default Mainroutes