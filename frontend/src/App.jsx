
import './App.css'
import LetterGenerator from './components/LetterGenerator'
import DatePlanner from './components/DatePlanner'

function App() {
  return (
    <div className="app">

      {/* Navigation bar */}
      <nav className="navbar">
        <h2 className="logo">Heartly<span>♥</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#letters">Love Letters</a>
          <a href="#dates">Date Planner</a>
        </div>
      </nav>

      {/* Hero section */}
      <section className="hero-section" id="home">
        <p className="tagline">MAKE EVERY MOMENT SPECIAL</p>

        <h1>
          Thoughtful moments,
          <br />
          <span>beautifully created.</span>
        </h1>

        <p className="hero-description">
          Create meaningful letters and unforgettable date plans
          with a little help from AI.
        </p>

        <div className="hero-buttons">
          <a href="#letters" className="primary-button">
            Write a Letter
          </a>

          <a href="#dates" className="secondary-button">
            Plan a Date
          </a>
        </div>
      </section>
      

      {/* Features section */}
      <section className="features" id="letters">
        <div className="feature-card">
          <h2>Love Letters</h2>
          <p>
            Turn your thoughts and feelings into personalized,
            meaningful letters.
          </p>
        </div>

        <div className="feature-card" id="dates">
          <h2>Date Planner</h2>
          <p>
            Discover creative date ideas and nearby places
            based on your preferences.
          </p>
        </div>
      </section>
      <LetterGenerator />
      <DatePlanner />

    </div>
  )
}

export default App
