import Greeting from './components/Greeting'
import ProfileCard from './components/ProfileCard'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Hello, World!</h1>
        <p>My first React component — Actoryx Technologies</p>
      </header>

      <section className="section">
        <Greeting name="Niranjan Reddy" />
      </section>

      <section className="section">
        <h2>Team Profiles of Interns</h2>
        <div className="card-grid">
          <ProfileCard name="Ravi Kumar" role="React Intern" email="ravi@actoryx.com" />
          <ProfileCard name="Priya Sharma" role="UI Intern" email="priya@actoryx.com" />
          <ProfileCard name="Arun Patel" role="Fullstack Intern" email="arun@actoryx.com" />
          <ProfileCard name="Arjun reddy" role="AI Intern" email="arjun@actoryx.com" />
        </div>
      </section>
    </div>
  )
}

export default App