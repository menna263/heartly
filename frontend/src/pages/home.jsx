
import { Link } from 'react-router-dom'
import Navbar from '../components/navbar'

function Home() {
  return (
    <div className="app">
      <Navbar />

      {/* Hero Section */}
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

      {/* Features Section */}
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

      {/* Professional Footer */}
      <footer className="site-footer">

        <div className="footer-main">

          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              Heartly<span>♥</span>
            </Link>

            <p>
              Thoughtful words. Meaningful moments.
              <br />
              Making every moment more special with AI.
            </p>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/letters">Love Letters</Link>
            <Link to="/dates">Date Planner</Link>
            <Link to="/history">My History</Link>
          </div>

          <div className="footer-column">
            <h3>Explore Heartly</h3>
            <a href="/#features">Our Features</a>
            <Link to="/letters">Create a Letter</Link>
            <Link to="/dates">Plan an Experience</Link>
          </div>

          <div className="footer-column footer-contact">
            <h3>Contact Us</h3>

            <p>Have a question or suggestion?</p>

            <a href="mailto:menichdav@gmail.com">
              ✉ menichdav@gmail.com
            </a>

            <a
              href="https://github.com/menna263"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Heartly. All rights reserved.</p>
          <p>Made with care ♥</p>
        </div>

      </footer>
    </div>
  )
}

export default Home
