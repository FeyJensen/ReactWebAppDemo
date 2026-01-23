import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Home from './Home'
import Login from './LoginPage'
import Details from './DetailsPage'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
        <Route 
          path="/home" 
          element={isAuthenticated ? <Home /> : <Navigate to="/" replace />} 
        />
        <Route 
          path="/details/:id" 
          element={isAuthenticated ? <Details /> : <Navigate to="/" replace />} 
        />
      </Routes>
    </Router>
  )
}

export default App
