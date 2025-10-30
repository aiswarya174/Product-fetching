import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AllProducts from './pages/AllProducts'
import ViewProducts from './pages/ViewProducts'
import PageNotFound from './pages/PageNotFound'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/allproducts' element ={<AllProducts/>} />
        <Route path='/viewproducts/:id' element ={<ViewProducts/>} />
        <Route path='*' element ={<PageNotFound/>} />
      </Routes>
    <Footer/>
    </>
  )
}

export default App
