import { useState } from 'react'
import EventForm from '../components/EventForm'
import EventList from '../components/EventList'
import Navbar from '../components/Navbar'

function EventsPage() {
  const [refresh, setRefresh] = useState(false)

  const triggerRefresh = () => setRefresh(prev => !prev)

  return (
    <div>
      <Navbar />
      <div style={{ padding: 20 }}>
        <h1>Événements</h1>
        <EventForm onEventCreated={triggerRefresh} />
        <EventList key={refresh} />
      </div>
    </div>
  )
}

export default EventsPage
