import { Link } from 'react-router-dom'
import Navbar from '../components/navbar'

function Home() {
  return (
    <div className="app">
      <Navbar />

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
          <Link to="/letters" className="primary-button">
            Write a Letter
          </Link>

          <Link to="/dates" className="secondary-button">
            Plan a Date
          </Link>
        </div>
      </section>

      <section className="features" id="features">
        <div className="feature-card">
          <h2>Love Letters</h2>
          <p>
            Turn your thoughts and feelings into personalized,
            meaningful letters.
          </p>
          <Link to="/letters" className="primary-button">
            Create a Letter
          </Link>
        </div>

        <div className="feature-card">
          <h2>Date Planner</h2>
          <p>
            Discover creative date ideas and nearby places
            based on your preferences.
          </p>
          <Link to="/dates" className="secondary-button">
            Plan a Date
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home