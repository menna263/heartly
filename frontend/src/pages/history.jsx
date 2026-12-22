
import { useState, useEffect } from 'react'
import Navbar from '../components/navbar'
import { useAuth } from '../context/authcontext'

function History() {
  const { token } = useAuth()

  const [letters, setLetters] = useState([])
  const [dates, setDates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copyMessage, setCopyMessage] = useState('')

  useEffect(() => {
    async function fetchHistory() {
      if (!token) {
        setError('Please log in to view your history.')
        setLoading(false)
        return
      }

      try {
        const headers = {
          Authorization: `Bearer ${token}`,
        }

        const [lettersResponse, datesResponse] = await Promise.all([
          fetch('http://127.0.0.1:8000/api/letters/history', { headers }),
          fetch('http://127.0.0.1:8000/api/dates/history', { headers }),
        ])

        if (!lettersResponse.ok || !datesResponse.ok) {
          throw new Error('Could not load your history.')
        }

        const lettersData = await lettersResponse.json()
        const datesData = await datesResponse.json()

        setLetters(lettersData.letters || [])
        setDates(datesData.date_plans || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [token])

  async function handleCopy(content) {
    try {
      await navigator.clipboard.writeText(content)
      setCopyMessage('Copied successfully!')
    } catch {
      setCopyMessage('Unable to copy. Please copy manually.')
    }

    setTimeout(() => setCopyMessage(''), 2500)
  }
  async function handleDelete(id, type) {
  const itemName = type === 'letter' ? 'love letter' : 'date plan'

  const confirmed = window.confirm(
    `Are you sure you want to delete this ${itemName}? This action cannot be undone.`
  )

  if (!confirmed) return

  try {
    const response = await fetch(
      type === 'letter'
        ? `http://127.0.0.1:8000/api/letters/${id}`
        : `http://127.0.0.1:8000/api/dates/${id}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.detail || 'Could not delete item.')
    }

    if (type === 'letter') {
      setLetters((previous) =>
        previous.filter((letter) => letter.id !== id)
      )
    } else {
      setDates((previous) =>
        previous.filter((date) => date.id !== id)
      )
    }

    setCopyMessage(data.message)
  } catch (err) {
    setError(err.message)
  }
}

  function formatDate(date) {
    if (!date) return 'Date unavailable'

    return new Date(date).toLocaleDateString()
  }

  return (
    <div className="app">
      <Navbar />

      <section className="history-section">
        <h1>My History</h1>
        <p>Your saved letters and date plans, all in one place.</p>

        {loading && <p>Loading your history...</p>}
        {error && <p className="error-message">{error}</p>}

        {!loading && !error && (
          <>
            <div className="history-category">
              <h2>My Love Letters</h2>

              {letters.length === 0 ? (
                <p>No saved letters yet.</p>
              ) : (
                <div className="history-grid">
                  {letters.map((letter) => (
                    <div className="history-card" key={letter.id}>
                      <h3>{letter.occasion}</h3>
                      <p className="history-date">
                        Created: {formatDate(letter.created_at)}
                      </p>

                      <p className="history-content">
                        {letter.letter}
                      </p>

                      <div className="history-actions">
  <button onClick={() => handleCopy(letter.letter)}>
    Copy Letter
  </button>

  <button
    className="history-delete-button"
    onClick={() => handleDelete(letter.id, 'letter')}
  >
    Delete Letter
  </button>
</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="history-category">
              <h2>My Date Plans</h2>

              {dates.length === 0 ? (
                <p>No saved date plans yet.</p>
              ) : (
                <div className="history-grid">
                  {dates.map((date) => (
                    <div className="history-card" key={date.id}>
                      <h3>{date.occasion}</h3>
                      <p className="history-date">
                        Created: {formatDate(date.created_at)}
                      </p>

                      <p className="history-content">
                        {date.date_plan}
                      </p>

                      <div className="history-actions">
  <button onClick={() => handleCopy(date.date_plan)}>
    Copy Date Plan
  </button>

  <button
    className="history-delete-button"
    onClick={() => handleDelete(date.id, 'date')}
  >
    Delete Date Plan
  </button>
</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {copyMessage && (
              <p className="success-message">{copyMessage}</p>
            )}
          </>
        )}
      </section>
    </div>
  )
}

export default History
