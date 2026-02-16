import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 20px',
      backgroundColor: '#333',
      color: 'white'
    }}>
      <div style={{ fontWeight: 'bold', fontSize: '20px' }}>
        Tennis Calendar
      </div>
      <div>
        <Link to="/" style={{ color: 'white', marginRight: 15, textDecoration: 'none' }}>Accueil</Link>
        <Link to="/events" style={{ color: 'white', marginRight: 15, textDecoration: 'none' }}>Événements</Link>
        <Link to="/equipements" style={{ color: 'white', marginRight: 15, textDecoration: 'none' }}>Équipements</Link>
        <Link to="/profil" style={{ color: 'white', textDecoration: 'none' }}>Profil</Link>
      </div>
    </nav>
  )
}

export default Navbar
