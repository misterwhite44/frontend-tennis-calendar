import { useEffect, useState, useCallback } from 'react'
import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import Navbar from '../components/Navbar'
import api from '../api/api'

const localizer = momentLocalizer(moment)

function Home() {
  const [events, setEvents] = useState([])
  const [todayEvents, setTodayEvents] = useState([])
  const [upcomingEvents, setUpcomingEvents] = useState([])
  const [pastEvents, setPastEvents] = useState([])

  // Controlled calendar state to ensure navigation works
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState('month')

  const fetchEvents = useCallback(() => {
    api.get('/events')
      .then(response => {
        const data = response.data.map(ev => ({
          ...ev,
          start: new Date(ev.start_datetime),
          end: new Date(ev.end_datetime)
        }))
        setEvents(data)

        const now = new Date()
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0)
        const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999)

        setTodayEvents(data.filter(e => e.start <= endOfToday && e.end >= startOfToday))
        setUpcomingEvents(data.filter(e => e.start > endOfToday))
        setPastEvents(data.filter(e => e.end < startOfToday))
      })
      .catch(err => {
        console.error('Failed to load events', err)
      })
  }, [])

  useEffect(() => {
    fetchEvents()
  }, [fetchEvents])

  // Called when user navigates with calendar toolbar (next / prev / today / click on day/month)
  const handleNavigate = (date, navView) => {
    setCurrentDate(date)
    // optional: refetch when user navigates to a new date range
    // fetchEvents()
  }

  const handleView = (newView) => {
    setView(newView)
  }

  // Optional quick-nav buttons (prev / today / next) to complement toolbar
  const goToToday = () => setCurrentDate(new Date())
  const goToPrev = () => {
    const d = new Date(currentDate)
    if (view === 'month') d.setMonth(d.getMonth() - 1)
    else if (view === 'week') d.setDate(d.getDate() - 7)
    else d.setDate(d.getDate() - 1)
    setCurrentDate(d)
  }
  const goToNext = () => {
    const d = new Date(currentDate)
    if (view === 'month') d.setMonth(d.getMonth() + 1)
    else if (view === 'week') d.setDate(d.getDate() + 7)
    else d.setDate(d.getDate() + 1)
    setCurrentDate(d)
  }

  // Styles
  const sectionStyle = {
    border: '2px solid #4caf50',
    borderRadius: 10,
    padding: 15,
    marginBottom: 30,
    backgroundColor: 'white',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  }

  const titleBarStyle = (color) => ({
    backgroundColor: color,
    color: 'white',
    padding: '8px 12px',
    borderRadius: '8px 8px 0 0',
    fontSize: '1.2rem',
    fontWeight: 'bold'
  })

  return (
    <div style={{ backgroundColor: '#e8f5e9', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: 20, maxWidth: 1200, margin: '0 auto' }}>
        <h1 style={{ color: '#1b5e20', marginBottom: 30 }}>Calendrier de Tennis 🎾</h1>

        <div style={{
          backgroundColor: 'white',
          padding: 20,
          borderRadius: 10,
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
          border: '2px solid #4caf50',
          marginBottom: 20
        }}>
          {/* Optional external navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>

            <div style={{ fontWeight: '600' }}>
              {moment(currentDate).format(view === 'month' ? 'MMMM YYYY' : view === 'week' ? 'DD MMM YYYY' : 'DD MMM YYYY')}
            </div>
          </div>

          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            style={{ height: 500 }}
            views={['month', 'week', 'day']}
            view={view}
            onView={handleView}
            date={currentDate}
            onNavigate={handleNavigate}
            selectable
          />
        </div>

        {/* Événements du jour */}
        <div style={sectionStyle}>
          <div style={titleBarStyle('#2e7d32')}>Événements du jour</div>
          <div style={{ padding: '10px 0' }}>
            {todayEvents.length > 0 ? todayEvents.map(ev => (
              <div key={ev.id} style={{ marginBottom: 10 }}>
                <strong>{ev.title}</strong><br />
                {ev.start.toLocaleTimeString()} → {ev.end.toLocaleTimeString()}<br />
                <small>{ev.description || 'Aucune description disponible'}</small>
              </div>
            )) : <p>Aucun événement aujourd'hui</p>}
          </div>
        </div>

        {/* Événements à venir */}
        <div style={sectionStyle}>
          <div style={titleBarStyle('#388e3c')}>Événements à venir</div>
          <div style={{ padding: '10px 0' }}>
            {upcomingEvents.length > 0 ? upcomingEvents.map(ev => (
              <div key={ev.id} style={{ marginBottom: 10 }}>
                <strong>{ev.title}</strong><br />
                {ev.start.toLocaleDateString()} {ev.start.toLocaleTimeString()}<br />
                <small>{ev.description || 'Aucune description disponible'}</small>
              </div>
            )) : <p>Aucun événement futur prévu</p>}
          </div>
        </div>

        {/* Événements passés */}
        <div style={sectionStyle}>
          <div style={titleBarStyle('#c62828')}>Événements passés</div>
          <div style={{ padding: '10px 0' }}>
            {pastEvents.length > 0 ? pastEvents.map(ev => (
              <div key={ev.id} style={{ marginBottom: 10 }}>
                <strong>{ev.title}</strong><br />
                {ev.start.toLocaleDateString()}<br />
                <small>{ev.description || 'Aucune description disponible'}</small>
              </div>
            )) : <p>Aucun événement passé</p>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
