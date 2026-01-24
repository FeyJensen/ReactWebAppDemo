import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function PhoneAuth({ setIsAuthenticated }) {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (phoneNumber !== '+254712345678') {
      setError('Invalid phone number')
      return
    }
    setError('')
    setIsAuthenticated(true) 
    navigate('/home')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="phoneNumber">Phone Number</label>
        <input
          type="tel"
          id="phoneNumber"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)} 
          placeholder="Enter your phone number"
          required
        />
        {error && <p style={{ color: 'red', fontSize: '0.875rem', marginTop: '0.25rem' }}>{error}</p>}
      </div>
      <button type="submit" className="login-button">
        Log In
      </button>
    </form>
  )
}

export default PhoneAuth
