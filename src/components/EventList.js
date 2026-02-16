import { useEffect, useState } from 'react'
import api from '../api/api'

function EventList() {
  const [events, setEvents] = useState([])
  const [editingEvent, setEditingEvent] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    start_datetime: '',
    end_datetime: '',
    location: ''
  })

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = () => {
    api.get('/events')
      .then(response => {
        const now = new Date()
        // Filtrer les événements dont la fin est après maintenant
        const upcomingEvents = response.data.filter(event => new Date(event.end_datetime) >= now)
        setEvents(upcomingEvents)
      })
      .catch(error => console.error('Erreur lors du chargement des événements:', error))
  }

  const handleEditClick = (event) => {
    setEditingEvent(event.id)
    setFormData({
      title: event.title,
      description: event.description || '',
      start_datetime: event.start_datetime,
      end_datetime: event.end_datetime,
      location: event.location || ''
    })
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleUpdate = async (id) => {
    try {
      const payload = {
        ...formData,
        start_datetime: formData.start_datetime.replace('T', ' '),
        end_datetime: formData.end_datetime.replace('T', ' ')
      }

      await api.put(`/events/${id}`, payload)
      setEditingEvent(null)
      fetchEvents()
    } catch (error) {
      console.error('Erreur lors de la mise à jour :', error)
    }
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🎾 Événements en cours et à venir</h2>
      {events.length === 0 ? (
        <p style={styles.empty}>Aucun événement en cours ou à venir.</p>
      ) : (
        <ul style={styles.list}>
          {events.map(event => (
            <li key={event.id} style={styles.card}>
              {editingEvent === event.id ? (
                <div>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Titre"
                    style={styles.input}
                  />
                  <input
                    type="datetime-local"
                    name="start_datetime"
                    value={formData.start_datetime}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                  <input
                    type="datetime-local"
                    name="end_datetime"
                    value={formData.end_datetime}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Lieu"
                    style={styles.input}
                  />
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Description"
                    style={styles.textarea}
                  />
                  <button onClick={() => handleUpdate(event.id)} style={styles.saveBtn}>
                    Sauvegarder
                  </button>
                  <button onClick={() => setEditingEvent(null)} style={styles.cancelBtn}>
                    Annuler
                  </button>
                </div>
              ) : (
                <>
                  <h3 style={styles.eventTitle}>{event.title}</h3>
                  <p style={styles.date}>
                    {new Date(event.start_datetime).toLocaleString()} — {new Date(event.end_datetime).toLocaleString()}
                  </p>
                  {event.location && <p style={styles.location}>📍 {event.location}</p>}
                  {event.description && <p style={styles.description}>{event.description}</p>}
                  <button onClick={() => handleEditClick(event)} style={styles.editBtn}>
                    Modifier
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const styles = {
  container: {
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    marginTop: '20px'
  },
  title: {
    color: '#2d6a4f',
    fontSize: '1.8rem',
    marginBottom: '15px',
    textAlign: 'center'
  },
  empty: {
    color: '#6c757d',
    textAlign: 'center'
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0
  },
  card: {
    backgroundColor: 'white',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '15px',
    borderLeft: '5px solid #1b4332',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
  },
  eventTitle: {
    margin: '0 0 8px',
    fontSize: '1.4rem',
    color: '#1b4332'
  },
  date: {
    margin: '5px 0',
    color: '#495057',
    fontSize: '0.95rem'
  },
  location: {
    margin: '5px 0',
    color: '#2d6a4f',
    fontWeight: '500'
  },
  description: {
    marginTop: '8px',
    fontSize: '0.9rem',
    color: '#555'
  },
  input: {
    display: 'block',
    width: '100%',
    marginBottom: '8px',
    padding: '8px'
  },
  textarea: {
    display: 'block',
    width: '100%',
    marginBottom: '8px',
    padding: '8px',
    minHeight: '60px'
  },
  editBtn: {
    marginTop: '10px',
    padding: '8px 12px',
    backgroundColor: '#2d6a4f',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  saveBtn: {
    marginTop: '10px',
    marginRight: '10px',
    padding: '8px 12px',
    backgroundColor: '#1b4332',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  cancelBtn: {
    marginTop: '10px',
    padding: '8px 12px',
    backgroundColor: '#d00000',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  }
}

export default EventList
