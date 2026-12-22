
import './App.css'

import { Routes, Route } from 'react-router-dom'
import History from './pages/history'
import Home from './pages/home'
import LetterPage from './pages/letterpage'
import DatePage from './pages/datepage'
import Login from './pages/login'
import Register from './pages/register'

function App() {
  return (
    <Routes>
      <Route path="/history" element={<History />} />
      <Route path="/" element={<Home />} />
      <Route path="/letters" element={<LetterPage />} />
      <Route path="/dates" element={<DatePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  )
}

export default App