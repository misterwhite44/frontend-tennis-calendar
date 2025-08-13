import { useEffect, useState } from 'react'
import api from '../api/api'
import Navbar from '../components/Navbar'

function Profil() {
  const [user, setUser] = useState(null)
  const userId = 1 // à remplacer par l'ID dynamique ou récupéré via auth

  useEffect(() => {
    api.get(`/users/${userId}`)
      .then(response => {
        setUser(response.data)
      })
      .catch(error => {
        console.error('Erreur lors du chargement du profil', error)
      })
  }, [userId])

  if (!user) {
    return (
      <div style={{ padding: 20 }}>
        <Navbar />
        <h2>Chargement...</h2>
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: '#e8f5e9', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: 20, maxWidth: 800, margin: '0 auto' }}>
        <h2 style={{ color: '#1b5e20' }}>Profil Utilisateur 🎾</h2>
        <div style={{
          backgroundColor: 'white',
          padding: 20,
          borderRadius: 10,
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
          border: '2px solid #4caf50'
        }}>
          <p><strong>Nom :</strong> {user.name}</p>
          <p><strong>Email :</strong> {user.email}</p>
          <p><strong>Date d’inscription :</strong> {new Date(user.created_at).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  )
}

export default Profil
