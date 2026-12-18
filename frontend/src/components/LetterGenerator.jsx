import { useState } from 'react'

function LetterGenerator() {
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

    setLoading(true)
    setError('')
    setLetter('')

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/letters/generate',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            interests,
            occasion,
            tone,
            personality,
            relationship,
            personal_message: personalMessage
          })
        }
      )

      if (!response.ok) {
        throw new Error('Could not generate your letter.')
      }

      const data = await response.json()

      setLetter(data.letter)

    } catch (error) {
      setError(error.message)

    } finally {
      setLoading(false)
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
          required
        />

        <label>What is the occasion?</label>
        <input
          type="text"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          placeholder="e.g. Birthday, anniversary"
          required
        />

        <label>Choose the letter tone</label>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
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
          required
        />

        <label>What is your relationship?</label>
        <input
          type="text"
          value={relationship}
          onChange={(e) => setRelationship(e.target.value)}
          placeholder="e.g. Friend, family member"
          required
        />

        <label>What personal message should be included?</label>
        <textarea
          value={personalMessage}
          onChange={(e) => setPersonalMessage(e.target.value)}
          placeholder="Write your personal message..."
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Generating...' : 'Generate My Letter'}
        </button>

      </form>

      {error && (
        <p className="error-message">{error}</p>
      )}

      {letter && (
        <div className="generated-letter">
          <h3>Your Generated Letter</h3>
          <p>{letter}</p>
          <button
      type="button"
      onClick={async () => {
  try {
    await navigator.clipboard.writeText(letter)
    setCopyMessage('Letter copied successfully!')
  } catch {
    setCopyMessage('Could not copy the letter.')
  }
}}
    >
      Copy Letter
    </button>
    {copyMessage && <p>{copyMessage}</p>}
        </div>
      )}

    </section>
  )
}

export default LetterGenerator
