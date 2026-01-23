import { Link } from 'react-router-dom'
import PhoneAuth from '../components/PhoneAuth'
import './LoginPage.css'

function Login({ setIsAuthenticated }) {
  return (
    <div className="login-container"
    style={{
      marginTop: "-3rem",
    }}>
      <div className="login-card">
        <h1>Login</h1>
        <PhoneAuth setIsAuthenticated={setIsAuthenticated} />
      </div>
    </div>
  )
}

export default Login
