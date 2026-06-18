import { useState } from 'react'

function getInitials(first, middle, last) {
  const parts = [first, middle, last].filter(Boolean)
  return parts.map(p => p.charAt(0).toUpperCase() + '.').join('')
}

function FullNameApp() {
  const [firstName, setFirstName] = useState('')
  const [middleName, setMiddleName] = useState('')
  const [lastName, setLastName] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (firstName.trim() || lastName.trim()) setSubmitted(true)
  }

  const handleReset = () => {
    setFirstName('')
    setMiddleName('')
    setLastName('')
    setSubmitted(false)
  }

  const fullName = [firstName, middleName, lastName].filter(Boolean).join(' ')
  const initials = getInitials(firstName, middleName, lastName)

  return (
    <div className="card">
      <h2>Enter Your Name</h2>

      <div className="form-group">
        <label>First Name</label>
        <input
          type="text"
          placeholder="e.g. Arukatla"
          value={firstName}
          onChange={(e) => { setFirstName(e.target.value); setSubmitted(false) }}
        />
      </div>

      <div className="form-group">
        <label>Middle Name <span className="optional">(optional)</span></label>
        <input
          type="text"
          placeholder="e.g. Niranjan"
          value={middleName}
          onChange={(e) => { setMiddleName(e.target.value); setSubmitted(false) }}
        />
      </div>

      <div className="form-group">
        <label>Last Name</label>
        <input
          type="text"
          placeholder="e.g. Reddy"
          value={lastName}
          onChange={(e) => { setLastName(e.target.value); setSubmitted(false) }}
        />
      </div>

      <div className="btn-row">
        <button className="btn-primary" onClick={handleSubmit}>Show Full Name</button>
        <button className="btn-secondary" onClick={handleReset}>Reset</button>
      </div>

      {submitted && fullName && (
        <div className="result">
          <div className="result-label">Full Name</div>
          <div className="result-name">{fullName}</div>
          <div className="result-label" style={{ marginTop: '12px' }}>Initials</div>
          <div className="result-initials">{initials}</div>
        </div>
      )}
    </div>
  )
}

export default FullNameApp