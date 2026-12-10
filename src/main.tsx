import {Component, StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Login from './Components/Pages/Login.tsx'
import Nav from './Components/Pages/Nav.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>

    {/* <App /> */}
    <Login/>
   <Nav/>

  </StrictMode>,
)
