
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authcontext'

function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Heartly<span>♥</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/letters">Love Letters</Link>
        <Link to="/dates">Date Planner</Link>
        <Link to="/history">My History</Link>
      </div>

      <div className="auth-nav">
        {isAuthenticated ? (
          <button onClick={handleLogout}>
            Log Out
          </button>
        ) : (
          <>
            <Link to="/login">Log In</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
