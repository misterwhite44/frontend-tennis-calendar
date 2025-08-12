import Navbar from '../components/Navbar'
import MyCalendar from '../components/Calendar'

function Home() {
  return (
    <div>
      <Navbar />
      <div style={{ padding: 20 }}>
        <h1>Calendrier de Tennis</h1>
        <MyCalendar />
      </div>
    </div>
  )
}

export default Home
