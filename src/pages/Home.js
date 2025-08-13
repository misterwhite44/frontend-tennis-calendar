import Navbar from '../components/Navbar'
import MyCalendar from '../components/Calendar'

function Home() {
  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <h1 style={styles.title}>🎾 Calendrier de Tennis</h1>
        <div style={styles.card}>
          <MyCalendar />
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: {
    backgroundColor: '#e8f5e9', // Vert clair
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif'
  },
  container: {
    padding: '20px',
    maxWidth: '1100px',
    margin: '0 auto'
  },
  title: {
    color: '#1b5e20',
    fontSize: '2rem',
    marginBottom: '20px',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '15px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    border: '2px solid #4caf50'
  }
}

export default Home
