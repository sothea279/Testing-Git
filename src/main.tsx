import {Component, StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Login from './Components/Pages/Login.tsx'
import Nav from './Components/Pages/Nav.tsx'
import Home from './Components/Pages/Home.tsx'
import Pricing from './Components/Pages/Pricing.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>

    {/* <App /> */}
    <Login/>
    <Home/>
    <section/>
   <Nav/>
   <Pricing/>

  </StrictMode>,
)
