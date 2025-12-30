import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import LawLibraryPage from './pages/LawLibraryPage'
import AboutPage from './pages/AboutPage'
import FindLawyersPage from './pages/FindLawyersPage'
import './styles/animations.css'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/law-library" element={<LawLibraryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/find-lawyers" element={<FindLawyersPage />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
