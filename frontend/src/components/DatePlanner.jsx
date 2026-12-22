
import { useState } from 'react'
import { useAuth } from '../context/authcontext'

function DatePlanner() {
  const { token, isAuthenticated } = useAuth()
  const [location, setLocation] = useState('')
  const [budget, setBudget] = useState('')
  const [interests, setInterests] = useState('')
  const [occasion, setOccasion] = useState('')
  const [preferences, setPreferences] = useState('')
  const [category, setCategory] = useState('cafes')

  const [datePlan, setDatePlan] = useState('')
  const [copyMessage, setCopyMessage] = useState('')
  
  const [places, setPlaces] = useState([])
  const [placesError, setPlacesError] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)
    setError('')
    setDatePlan('')
    setPlaces([])

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/dates/complete-plan',
        {
          method: 'POST',
          headers: {
  'Content-Type': 'application/json',
  ...(token && {
    Authorization: `Bearer ${token}`
  })
},
          body: JSON.stringify({
            location,
            budget,
            interests,
            occasion,
            preferences,
            category
          })
        }
      )

     const data = await response.json()

if (!response.ok) {
  throw new Error(data.detail || 'Could not create your date plan.')
}
      setDatePlan(data.date_plan)
      setPlaces(data.places)
      setPlacesError(data.places_error || '')

    } catch (error) {
      setError(error.message)

    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="date-section" id="date-planner">

      <h2>Plan a Special Date</h2>

      <p>
        Tell Heartly what you have in mind and discover
        creative date ideas and nearby places.
      </p>

      <form className="date-form" onSubmit={handleSubmit}>

        <label>Where would you like to plan your date?</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g. Addis Ababa"
          required
        />

        <label>What is your budget?</label>
        <input
          type="text"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          placeholder="e.g. 1000 ETB"
          required
        />

        <label>What activities do you enjoy?</label>
        <input
          type="text"
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
          placeholder="e.g. coffee, music, nature"
          required
        />

        <label>What is the occasion?</label>
        <input
          type="text"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          placeholder="e.g. Birthday, casual date"
          required
        />

        <label>Describe your preferred experience</label>
        <textarea
          value={preferences}
          onChange={(e) => setPreferences(e.target.value)}
          placeholder="e.g. relaxing and outdoors"
          required
        />

        <label>What type of place are you looking for?</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="cafes">Cafes</option>
          <option value="restaurants">Restaurants</option>
          <option value="parks">Parks</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? 'Planning Your Date...' : 'Plan My Date'}
        </button>

      </form>

      {error && (
        <p className="error-message">{error}</p>
      )}

      {datePlan && (
        <div className="date-results">

          <h3>Your AI Date Plan</h3>
          <p>{datePlan}</p>

          <button
      type="button"
      onClick={async () => {
  try {
    await navigator.clipboard.writeText(datePlan)
    setCopyMessage('Date plan copied successfully!')
  } catch {
    setCopyMessage('Could not copy the date plan.')
  }
}}
      
    >
      Copy Date Plan
    </button>
    {copyMessage && <p>{copyMessage}</p>}

          <h3>Nearby Places</h3>
          {placesError && (
  <p className="error-message">{placesError}</p>
)}

          {places.length > 0 ? (
            places.map((place, index) => (
              
  <div className="place-card" key={index}>
  <h4>{place.name}</h4>

  <p>Category: {place.category}</p>

  <a
    href={`https://www.openstreetmap.org/?mlat=${place.latitude}&mlon=${place.longitude}#map=17/${place.latitude}/${place.longitude}`}
    target="_blank"
    rel="noopener noreferrer"
  >
    View on Map
  </a>
</div>

            ))
          ) : (
            <p>No nearby places were found.</p>
          )}

        </div>
      )}

    </section>
  )
}

export default DatePlanner

