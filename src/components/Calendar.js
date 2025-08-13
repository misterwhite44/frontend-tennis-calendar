import { Calendar, dateFnsLocalizer } from 'react-big-calendar'
import { format, parse, startOfWeek, getDay } from 'date-fns'
import fr from 'date-fns/locale/fr'
import 'react-big-calendar/lib/css/react-big-calendar.css'

const locales = { fr }

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales
})

function MyCalendar({ events = [] }) {
  return (
    <Calendar
      localizer={localizer}
      events={events}
      startAccessor="start"
      endAccessor="end"
      style={{ height: 500 }}
      views={['month', 'week', 'day']}
      messages={{
        month: 'Mois',
        week: 'Semaine',
        day: 'Jour',
        today: 'Aujourd’hui',
        previous: 'Précédent',
        next: 'Suivant'
      }}
    />
  )
}

export default MyCalendar
