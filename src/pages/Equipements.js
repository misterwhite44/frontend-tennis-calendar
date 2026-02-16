import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import api from '../api/api'

function Equipements() {
  const [equipements, setEquipements] = useState([])

  const [formData, setFormData] = useState({
    user_id: 1,
    type: '',
    brand: '',
    model: '',
    purchase_date: '',
    condition: '',
    notes: ''
  })

  useEffect(() => {
    fetchEquipements()
  }, [])

  const fetchEquipements = () => {
    api.get('/equipment')
      .then(response => setEquipements(response.data))
      .catch(error => console.error('Erreur chargement équipements', error))
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    api.post('/equipment', formData)
      .then(() => {
        setFormData({
          user_id: 1,
          type: '',
          brand: '',
          model: '',
          purchase_date: '',
          condition: '',
          notes: ''
        })
        fetchEquipements()
      })
      .catch(error => console.error('Erreur création équipement', error))
  }

  const sectionStyle = {
    border: '2px solid #4caf50',
    borderRadius: 10,
    padding: 20,
    marginBottom: 30,
    backgroundColor: 'white',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  }

  return (
    <div style={{ backgroundColor: '#e8f5e9', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: 20, maxWidth: 1000, margin: '0 auto' }}>
        <h1 style={{ color: '#1b5e20', marginBottom: 30 }}>Gestion du matériel 🎾</h1>

        <div style={sectionStyle}>
          <h2>Ajouter un équipement</h2>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <select name="type" value={formData.type} onChange={handleChange} required>
              <option value="">Type</option>
              <option value="Raquette">Raquette</option>
              <option value="Cordage">Cordage</option>
              <option value="Chaussures">Chaussures</option>
              <option value="Sac">Sac</option>
              <option value="Balles">Balles</option>
            </select>

            <input
              type="text"
              name="brand"
              placeholder="Marque"
              value={formData.brand}
              onChange={handleChange}
            />

            <input
              type="text"
              name="model"
              placeholder="Modèle"
              value={formData.model}
              onChange={handleChange}
            />

            <input
              type="date"
              name="purchase_date"
              value={formData.purchase_date}
              onChange={handleChange}
            />

            <input
              type="text"
              name="condition"
              placeholder="État (Neuf, Bon, Usé...)"
              value={formData.condition}
              onChange={handleChange}
            />

            <textarea
              name="notes"
              placeholder="Notes"
              value={formData.notes}
              onChange={handleChange}
            />

            <button
              type="submit"
              style={{
                backgroundColor: '#2e7d32',
                color: 'white',
                padding: 10,
                border: 'none',
                borderRadius: 5,
                cursor: 'pointer'
              }}
            >
              Ajouter
            </button>
          </form>
        </div>

        <div style={sectionStyle}>
          <h2>Mes équipements</h2>

          {equipements.length > 0 ? (
            equipements.map(eq => (
              <div
                key={eq.id}
                style={{
                  border: '1px solid #c8e6c9',
                  borderRadius: 8,
                  padding: 15,
                  marginBottom: 15,
                  backgroundColor: '#f9fff9'
                }}
              >
                <strong>{eq.type}</strong>
                <div>Marque : {eq.brand || 'Non renseignée'}</div>
                <div>Modèle : {eq.model || 'Non renseigné'}</div>
                <div>Date d’achat : {eq.purchase_date || 'Non renseignée'}</div>
                <div>État : {eq.condition || 'Non renseigné'}</div>
                <div>Notes : {eq.notes || 'Aucune note'}</div>
              </div>
            ))
          ) : (
            <p>Aucun équipement enregistré</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Equipements
