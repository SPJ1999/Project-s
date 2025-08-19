import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/footer'
import Home from './components/Home/home'
import About from './components/AboutUs/about'
import { BrowserRouter } from "react-router-dom";
import ReactDOM from "react-dom/client";
import { Routes, Route, Link } from "react-router-dom";
function App() {

  return (
    <>
    <Header />
    <Footer />
    <Home />
    <About />
    </>
  )
}

export default App
