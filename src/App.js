import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import EventsPage from './pages/EventsPage'
import Profil from './components/Profil'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/profil" element={<Profil />} />
      </Routes>
    </Router>
  )
}

export default App
