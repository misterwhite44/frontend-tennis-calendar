import { useEffect, useState } from 'react'
import api from '../api/api'
import Navbar from '../components/Navbar'

function Profil() {
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState(null)
  const [editing, setEditing] = useState(false)
  const [formStats, setFormStats] = useState({
    amateur_ranking: '',
    amateur_points: ''
  })
  const userId = 1 // à remplacer par l'ID dynamique ou récupéré via auth

  useEffect(() => {
    // Récupérer les infos utilisateur et club
    api.get(`/users/${userId}`)
      .then(response => setUser(response.data))
      .catch(error => console.error('Erreur lors du chargement du profil', error))

    // Récupérer les stats tennis
    fetchStats()
  }, [userId])

  const fetchStats = () => {
    api.get(`/tennis_stats/${userId}`)
      .then(response => {
        setStats(response.data)
        setFormStats({
          amateur_ranking: response.data.amateur_ranking || '',
          amateur_points: response.data.amateur_points || ''
        })
      })
      .catch(error => console.error('Erreur lors du chargement des stats tennis', error))
  }

  const handleInputChange = (e) => {
    setFormStats({ ...formStats, [e.target.name]: e.target.value })
  }

  const handleSave = async () => {
    try {
      await api.put(`/tennis_stats/${userId}`, formStats)
      setEditing(false)
      fetchStats()
    } catch (error) {
      console.error('Erreur lors de la mise à jour des stats:', error)
    }
  }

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

        {/* Carte profil utilisateur */}
        <div style={{
          backgroundColor: 'white',
          padding: 20,
          borderRadius: 10,
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
          border: '2px solid #4caf50',
          marginBottom: 20
        }}>
          <p><strong>Nom :</strong> {user.username}</p>
          <p><strong>Email :</strong> {user.email}</p>
          <p><strong>Date d’inscription :</strong> {new Date(user.created_at).toLocaleDateString()}</p>

          {user.club_name && (
            <>
              <hr style={{ margin: '10px 0' }} />
              <h3 style={{ color: '#1b5e20' }}>Club lié</h3>
              <p><strong>Nom :</strong> {user.club_name}</p>
              <p><strong>Adresse :</strong> {user.club_address}, {user.club_postal_code} {user.club_city}</p>
              {user.club_website && <p><strong>Site web :</strong> <a href={user.club_website} target="_blank" rel="noreferrer">{user.club_website}</a></p>}
            </>
          )}
        </div>

        {/* Carte stats tennis */}
        {stats ? (
          <div style={{
            backgroundColor: 'white',
            padding: 20,
            borderRadius: 10,
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            border: '2px solid #2196f3'
          }}>
            <h3 style={{ color: '#1565c0' }}>Stats Tennis Amateur</h3>

            {editing ? (
              <>
                <div style={{ marginBottom: 10 }}>
                  <label><strong>Classement :</strong></label><br />
                  <input
                    type="text"
                    name="amateur_ranking"
                    value={formStats.amateur_ranking}
                    onChange={handleInputChange}
                    style={{ padding: 5, width: '100%', marginTop: 5 }}
                  />
                </div>
                <div style={{ marginBottom: 10 }}>
                  <label><strong>Points :</strong></label><br />
                  <input
                    type="number"
                    name="amateur_points"
                    value={formStats.amateur_points}
                    onChange={handleInputChange}
                    style={{ padding: 5, width: '100%', marginTop: 5 }}
                  />
                </div>
                <button
                  onClick={handleSave}
                  style={{ padding: '8px 12px', backgroundColor: '#1b5e20', color: 'white', border: 'none', borderRadius: 5, marginRight: 10 }}
                >
                  Sauvegarder
                </button>
                <button
                  onClick={() => setEditing(false)}
                  style={{ padding: '8px 12px', backgroundColor: '#d00000', color: 'white', border: 'none', borderRadius: 5 }}
                >
                  Annuler
                </button>
              </>
            ) : (
              <>
                <p><strong>Classement :</strong> {stats.amateur_ranking}</p>
                <p><strong>Points :</strong> {stats.amateur_points}</p>
                <p><strong>Matches gagnés :</strong> {stats.matches_won}</p>
                <p><strong>Matches perdus :</strong> {stats.matches_lost}</p>
                <button
                  onClick={() => setEditing(true)}
                  style={{ padding: '8px 12px', backgroundColor: '#1565c0', color: 'white', border: 'none', borderRadius: 5, marginTop: 10 }}
                >
                  Modifier Classement / Points
                </button>
              </>
            )}
          </div>
        ) : (
          <p>Chargement des stats tennis...</p>
        )}
      </div>
    </div>
  )
}

export default Profil
