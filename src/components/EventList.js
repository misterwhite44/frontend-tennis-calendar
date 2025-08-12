import { useEffect, useState } from 'react'
import api from '../api/api'

function EventList() {
  const [events, setEvents] = useState([])

  useEffect(() => {
    api.get('/events')
      .then(response => setEvents(response.data))
  }, [])

  return (
    <div>
      <h2>Liste des événements</h2>
      <ul>
        {events.map(event => (
          <li key={event.id}>
            {event.title} - {new Date(event.start_datetime).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default EventList
