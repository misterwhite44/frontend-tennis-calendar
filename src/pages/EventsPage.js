import { useState } from 'react'
import EventForm from '../components/EventForm'
import EventList from '../components/EventList'
import Navbar from '../components/Navbar'

function EventsPage() {
  const [refresh, setRefresh] = useState(false)

  const triggerRefresh = () => setRefresh(prev => !prev)

  const pageStyle = {
    background: 'linear-gradient(135deg, #3ca55c, #b5ac49)', // vert gazon dégradé
    minHeight: '100vh',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  }

  const titleStyle = {
    textAlign: 'center',
    color: 'white',
    fontSize: '2.5rem',
    textShadow: '2px 2px 5px rgba(0,0,0,0.3)',
    marginBottom: '30px'
  }

  const contentBox = {
    backgroundColor: 'white',
    borderRadius: '15px',
    padding: '20px',
    boxShadow: '0px 4px 15px rgba(0,0,0,0.2)',
    maxWidth: '900px',
    margin: '0 auto'
  }

  return (
    <div style={pageStyle}>
      <Navbar />
      <h1 style={titleStyle}>🎾 Gestion des Événements</h1>
      <div style={contentBox}>
        <EventForm onEventCreated={triggerRefresh} />
        <hr style={{ margin: '30px 0', border: '1px solid #ccc' }} />
        <EventList key={refresh} />
      </div>
    </div>
  )
}

export default EventsPage
