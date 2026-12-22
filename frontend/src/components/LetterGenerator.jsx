
import { useState } from 'react'
import { useAuth } from '../context/authcontext'

function LetterGenerator() {
  const { token, isAuthenticated } = useAuth()

  const [interests, setInterests] = useState('')
  const [occasion, setOccasion] = useState('')
  const [tone, setTone] = useState('')
  const [personality, setPersonality] = useState('')
  const [relationship, setRelationship] = useState('')
  const [personalMessage, setPersonalMessage] = useState('')

  const [letter, setLetter] = useState('')
  const [copyMessage, setCopyMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    if (!isAuthenticated || !token) {
      setError('Please log in before generating a letter.')
      return
    }

    if (
      !interests.trim() ||
      !occasion.trim() ||
      !personality.trim() ||
      !relationship.trim() ||
      !personalMessage.trim() ||
      !tone
    ) {
      setError('Please complete all fields before generating your letter.')
      return
    }

    setLoading(true)
    setError('')
    setLetter('')
    setCopyMessage('')

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/letters/generate',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            interests: interests.trim(),
            occasion: occasion.trim(),
            tone,
            personality: personality.trim(),
            relationship: relationship.trim(),
            personal_message: personalMessage.trim()
          })
        }
      )

      if (response.status === 401) {
        throw new Error('Your session has expired. Please log in again.')
      }

      if (!response.ok) {
        throw new Error(
          `The server returned an error (${response.status}). Please try again.`
        )
      }

      const data = await response.json()

      if (!data.letter || typeof data.letter !== 'string') {
        throw new Error('The AI did not return a valid letter. Please try again.')
      }

      setLetter(data.letter)

    } catch (error) {
      if (error instanceof TypeError) {
        setError(
          'Unable to connect to the server. Please check that your backend is running.'
        )
      } else {
        setError(error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(letter)
      setCopyMessage('Letter copied successfully!')
    } catch {
      setCopyMessage('Could not copy the letter. Please copy it manually.')
    }
  }

  return (
    <section className="letter-section" id="letter-generator">

      <h2>Create a Personalized Letter</h2>

      <p>
        Tell us a little about the person and let Heartly
        help you create something meaningful.
      </p>

      <form className="letter-form" onSubmit={handleSubmit}>

        <label>What are their interests?</label>
        <input
          type="text"
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
          placeholder="e.g. music, reading, nature"
          disabled={loading}
          required
        />

        <label>What is the occasion?</label>
        <input
          type="text"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          placeholder="e.g. Birthday, anniversary"
          disabled={loading}
          required
        />

        <label>Choose the letter tone</label>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          disabled={loading}
          required
        >
          <option value="">Select a tone</option>
          <option value="Romantic">Romantic</option>
          <option value="Friendly">Friendly</option>
          <option value="Heartfelt">Heartfelt</option>
          <option value="Playful">Playful</option>
        </select>

        <label>Describe their personality</label>
        <textarea
          value={personality}
          onChange={(e) => setPersonality(e.target.value)}
          placeholder="Describe their personality..."
          disabled={loading}
          required
        />

        <label>What is your relationship?</label>
        <input
          type="text"
          value={relationship}
          onChange={(e) => setRelationship(e.target.value)}
          placeholder="e.g. Friend, family member"
          disabled={loading}
          required
        />

        <label>What personal message should be included?</label>
        <textarea
          value={personalMessage}
          onChange={(e) => setPersonalMessage(e.target.value)}
          placeholder="Write your personal message..."
          disabled={loading}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Generating your letter...' : 'Generate My Letter'}
        </button>

      </form>

      {loading && (
        <p className="loading-message" role="status">
          Please wait while Heartly creates your personalized letter...
        </p>
      )}

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {letter && (
        <div className="generated-letter">
          <h3>Your Generated Letter</h3>

          <p>{letter}</p>

          <button type="button" onClick={handleCopy}>
            Copy Letter
          </button>

          {copyMessage && (
            <p role="status">{copyMessage}</p>
          )}
        </div>
      )}

    </section>
  )
}

export default LetterGenerator

