import {Component, StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Login from './Components/Pages/Login.tsx'
import HeroSection from "./Components/Pages/HeroSection.tsx";
import Home from "./Components/Pages/Home.tsx";
import Section from "./Components/Pages/Section.tsx";
import About from "./Components/Pages/About.tsx";
import Nav from './Components/Pages/Nav.tsx'
import Cards from './Components/Pages/Cards.tsx'
import Footer from "./Components/Pages/Footer.tsx";
import SectionPage from "./Components/Pages/HeroSectionPage.tsx";
import Banner from './Components/Pages/Banner.tsx'
import Article from "./Components/Pages/Article.tsx";
import PageSection from './Components/Pages/SectionPage.tsx'
import CardComponent from './Components/Pages/CardComponent.tsx'

createRoot(document.getElementById('root')!).render(
    <StrictMode>

    {/* <App /> */}
    <Login/>
    <Home/>
    <section/>
   <HeroSection />
    <About />
    <Nav />
    <Cards />
        <Footer />
        <SectionPage/>
        <Banner />
        <Article/>
        <PageSection/>
        <CardComponent />

  </StrictMode>
)
