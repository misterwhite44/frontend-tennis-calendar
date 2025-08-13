import { useEffect, useState } from 'react'
import api from '../api/api'

function EventList() {
  const [events, setEvents] = useState([])

  useEffect(() => {
    api.get('/events')
      .then(response => setEvents(response.data))
  }, [])

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🎾 Liste des événements</h2>
      {events.length === 0 ? (
        <p style={styles.empty}>Aucun événement pour le moment.</p>
      ) : (
        <ul style={styles.list}>
          {events.map(event => (
            <li key={event.id} style={styles.card}>
              <h3 style={styles.eventTitle}>{event.title}</h3>
              <p style={styles.date}>
                {new Date(event.start_datetime).toLocaleString()} — {new Date(event.end_datetime).toLocaleString()}
              </p>
              {event.location && <p style={styles.location}>📍 {event.location}</p>}
              {event.description && <p style={styles.description}>{event.description}</p>}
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
  }
}

export default EventList
