import './App.css'

function App() {
  
  const announcements = [
    {
      id: 1,
      day: 'Monday',
      event: 'Web Development Workshop',
      description: 'Learn modern web development techniques with React.'
    },
    {
      id: 2,
      day: 'Tuesday',
      event: 'Machine Learning & AI Summit',
      description: 'Explore the future of artificial intelligence '
    },
    {
      id: 3,
      day: 'Wednesday',
      event: 'Mobile App Development Bootcamp',
      description: 'Master cross-platform mobile development .'
    },
    {
      id: 4,
      day: 'Thursday',
      event: 'UI/UX Design Masterclass',
      description: 'Transform your design skills '
    },
    {
      id: 5,
      day: 'Friday',
      event: 'Cloud Computing & DevOps',
      description: 'Dive into cloud infrastructure'
    }
  ]


  return (
    <div className="app">
      <header className="header">
        <h1>Community Events</h1>
        <p className="subtitle">Stay connected with upcoming events in your community</p>
      </header>
      
      <main className="events-container">
        {announcements.map((item) => (
          <div key={item.id} className="event-card">
            <div className="event-header">
              <h2 className="event-title">{item.event}</h2>
              <span className="event-date">{item.day}</span>
            </div>
            <p className="event-description">{item.description}</p>
            <button 
              className="event-action-btn" 
              onClick={() => handleAction(item.id)}
            >
              Learn More
            </button>
          </div>
        ))}
      </main>
    </div>
  )
}

export default App
