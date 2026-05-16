
import React from 'react'
import Header from './components/header/header'
import Home from './components/Home/home'
import Footer from './components/footer/footer'

import { Outlet } from 'react-router-dom'

function App() {
  return (
    < >
    
    <Header />
    <Outlet />
    <Footer />

    
    
    </>
  )
}


export default App
