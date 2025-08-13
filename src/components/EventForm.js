import React, { useState } from 'react'

const backend_url = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000'

function EventForm() {
  const [formData, setFormData] = useState({
    user_id: '',
    title: '',
    description: '',
    start_datetime: '',
    end_datetime: '',
    location: ''
  })

  const [message, setMessage] = useState('')

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()

    const { user_id, title, start_datetime, end_datetime } = formData
    if (!user_id || !title || !start_datetime || !end_datetime) {
      setMessage('user_id, title, start_datetime and end_datetime are required')
      return
    }

    try {
      const response = await fetch(`${backend_url}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        const data = await response.json()
        setMessage(`Événement créé avec l’ID ${data.id}`)
        setFormData({
          user_id: '',
          title: '',
          description: '',
          start_datetime: '',
          end_datetime: '',
          location: ''
        })
      } else {
        const errorData = await response.json()
        setMessage(`Erreur : ${errorData.error}`)
      }
    } catch (error) {
      setMessage('Erreur : ' + error.message)
    }
  }

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    backgroundColor: '#f9fff7',
    padding: '20px',
    borderRadius: '10px',
    border: '2px solid #3ca55c',
    boxShadow: '0px 4px 12px rgba(0,0,0,0.1)'
  }

  const labelStyle = {
    fontWeight: 'bold',
    color: '#2e5d34'
  }

  const inputStyle = {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    fontSize: '1rem'
  }

  const buttonStyle = {
    backgroundColor: '#3ca55c',
    color: 'white',
    padding: '12px',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: '0.3s'
  }

  const messageStyle = {
    marginTop: '10px',
    fontWeight: 'bold',
    color: message.startsWith('Erreur') ? 'red' : 'green'
  }

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <div>
        <label style={labelStyle}>ID Utilisateur :</label>
        <input
          style={inputStyle}
          type="number"
          name="user_id"
          value={formData.user_id}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label style={labelStyle}>Titre :</label>
        <input
          style={inputStyle}
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label style={labelStyle}>Description :</label>
        <textarea
          style={inputStyle}
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
      </div>
      <div>
        <label style={labelStyle}>Date et heure de début :</label>
        <input
          style={inputStyle}
          type="datetime-local"
          name="start_datetime"
          value={formData.start_datetime}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label style={labelStyle}>Date et heure de fin :</label>
        <input
          style={inputStyle}
          type="datetime-local"
          name="end_datetime"
          value={formData.end_datetime}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label style={labelStyle}>Lieu :</label>
        <input
          style={inputStyle}
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
        />
      </div>
      <button type="submit" style={buttonStyle} onMouseOver={e => e.target.style.backgroundColor = '#2e5d34'} onMouseOut={e => e.target.style.backgroundColor = '#3ca55c'}>
        🎾 Créer l’événement
      </button>
      {message && <p style={messageStyle}>{message}</p>}
    </form>
  )
}

export default EventForm
