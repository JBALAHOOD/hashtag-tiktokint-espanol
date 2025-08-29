import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Generator from './pages/Generator'
import Tips from './pages/Tips'
import './App.css'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inicio" element={<Home />} />
          <Route path="/generador" element={<Generator />} />
          <Route path="/consejos" element={<Tips />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App