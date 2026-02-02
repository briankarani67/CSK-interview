import './App.css'

function App() {
  
  const announcements = [
    {
      id: 1,
      day: 'Monday',
      event: 'Web Development Workshop',
      description: 'Learn modern web development techniques with React, Node.js, and the latest frontend frameworks. Build responsive, scalable web applications from scratch.'
    },
    {
      id: 2,
      day: 'Tuesday',
      event: 'Machine Learning & AI Summit',
      description: 'Explore the future of artificial intelligence and machine learning. Discover cutting-edge algorithms, neural networks, and practical AI applications in real-world scenarios.'
    },
    {
      id: 3,
      day: 'Wednesday',
      event: 'Mobile App Development Bootcamp',
      description: 'Master cross-platform mobile development with React Native and Flutter. Build stunning iOS and Android apps with a single codebase.'
    },
    {
      id: 4,
      day: 'Thursday',
      event: 'UI/UX Design Masterclass',
      description: 'Transform your design skills with hands-on UI/UX principles. Learn user research, wireframing, prototyping, and creating delightful user experiences.'
    },
    {
      id: 5,
      day: 'Friday',
      event: 'Cloud Computing & DevOps',
      description: 'Dive into cloud infrastructure, containerization, and CI/CD pipelines. Learn AWS, Docker, Kubernetes, and modern deployment strategies.'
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
