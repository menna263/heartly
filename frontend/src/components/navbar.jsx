
import { NavLink, useNavigate } from 'react-router-dom'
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
      <NavLink to="/" className="logo">
        Heartly<span>♥</span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/letters">Love Letters</NavLink>
        <NavLink to="/dates">Date Planner</NavLink>
        <NavLink to="/history">My History</NavLink>
      </div>

      <div className="auth-nav">
        {isAuthenticated ? (
          <button onClick={handleLogout}>Log Out</button>
        ) : (
          <>
            <NavLink to="/login">Log In</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar

